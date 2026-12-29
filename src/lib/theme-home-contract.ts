/** Home contract shared with App/CLI 2.5: fractions are of the fixed content viewport. */
export const HOME_ACTION_SLOTS = ['home.reply.artwork', 'home.bots.artwork', 'home.bot-manage.artwork', 'home.session-create.artwork'] as const;
export type HomeActionArtworkSlot = typeof HOME_ACTION_SLOTS[number];
type Device = 'compact' | 'regular';
type Anchor = 'top-left' | 'top' | 'top-right' | 'left' | 'center' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right';
export interface HomeCompositionPlacement {
  anchor: Anchor; width: number; height: number; offsetX: number; offsetY: number;
  fade: 'auto' | 'left' | 'right' | 'top' | 'bottom' | 'none'; fadeStrength: number;
}
type Profile<T> = Partial<T> & { compact?: Partial<T>; regular?: Partial<T> };
export type HomeComposition = Partial<Record<'default' | 'classic' | 'editorial' | 'desktop', Profile<HomeCompositionPlacement>>>;
export type HomeActionSize = { width: number; height: number };
export type HomeActionSizes = Partial<Record<HomeActionArtworkSlot, Profile<HomeActionSize>>>;
type Rules = Record<string, readonly string[] | readonly [number, number]>;
const placementRules: Rules = {
  anchor: ['top-left', 'top', 'top-right', 'left', 'center', 'right', 'bottom-left', 'bottom', 'bottom-right'],
  width: [0.2, 1.5], height: [0.2, 1.5], offsetX: [-0.5, 0.5], offsetY: [-0.5, 0.5],
  fade: ['auto', 'left', 'right', 'top', 'bottom', 'none'], fadeStrength: [0, 1],
};
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function readFields(value: unknown, rules: Rules, responsive: boolean): Record<string, unknown> {
  if (!record(value)) throw new Error('Invalid Home theme profile');
  const result: Record<string, unknown> = {};
  for (const [key, field] of Object.entries(value)) {
    if (responsive && (key === 'compact' || key === 'regular')) {
      result[key] = readFields(field, rules, false); continue;
    }
    const rule = Object.hasOwn(rules, key) ? rules[key] : undefined;
    const valid = rule && (typeof rule[0] === 'number'
      ? typeof field === 'number' && Number.isFinite(field) && field >= rule[0] && field <= (rule[1] as number)
      : typeof field === 'string' && (rule as readonly string[]).includes(field));
    if (!valid) throw new Error(`Invalid Home theme field: ${key}`);
    result[key] = field;
  }
  return result;
}
function readProfiles(value: unknown, keys: readonly string[], rules: Rules) {
  if (value === undefined) return undefined;
  if (!record(value)) throw new Error('Invalid Home theme profiles');
  const result: Record<string, unknown> = {};
  for (const [key, profile] of Object.entries(value)) {
    if (!keys.includes(key)) throw new Error(`Unknown Home theme profile: ${key}`);
    result[key] = readFields(profile, rules, true);
  }
  return result;
}
export function readHomeComposition(value: unknown): HomeComposition | undefined {
  return readProfiles(value, ['default', 'classic', 'editorial', 'desktop'], placementRules) as HomeComposition | undefined;
}
export function readHomeActionSizes(value: unknown): HomeActionSizes | undefined {
  return readProfiles(value, HOME_ACTION_SLOTS, { width: [16, 320], height: [16, 160] }) as HomeActionSizes | undefined;
}
export function resolveHomeComposition(composition: HomeComposition | undefined, layout: 'classic' | 'editorial' | 'desktop' | 'stage', device: Device): HomeCompositionPlacement | null {
  const shared = composition?.default;
  // Stage has no layout override in the contract: only the shared profile applies.
  const chosen = layout === 'stage' ? undefined : composition?.[layout];
  if (!shared && !chosen) return null;
  const base = (profile: Profile<HomeCompositionPlacement> | undefined) => {
    const { compact: _compact, regular: _regular, ...placement } = profile ?? {};
    return placement;
  };
  return { anchor: 'bottom-right', width: 1, height: 0.72, offsetX: 0, offsetY: 0, fade: 'auto', fadeStrength: 0.8,
    ...base(shared), ...shared?.[device], ...base(chosen), ...chosen?.[device] };
}
export function homeCompositionFrame(placement: HomeCompositionPlacement, viewport: HomeActionSize) {
  const x = placement.anchor.includes('left') ? 0 : placement.anchor.includes('right') ? 1 : 0.5;
  const y = placement.anchor.startsWith('top') ? 0 : placement.anchor.startsWith('bottom') ? 1 : 0.5;
  const width = viewport.width * placement.width, height = viewport.height * placement.height;
  return { width, height, left: (viewport.width - width) * x + viewport.width * placement.offsetX,
    top: (viewport.height - height) * y + viewport.height * placement.offsetY };
}
export function homeCompositionMask(placement: HomeCompositionPlacement): string {
  const edge = placement.fade === 'auto'
    ? placement.anchor.includes('left') ? 'right' : placement.anchor.startsWith('top') ? 'bottom' : 'left'
    : placement.fade;
  if (edge === 'none') return 'none';
  const direction = { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }[edge];
  return `linear-gradient(to ${direction}, rgba(0,0,0,${1 - placement.fadeStrength}) 0%, rgba(0,0,0,${1 - placement.fadeStrength * 0.65}) 55%, #000 100%)`;
}
export function resolveHomeActionSize(sizes: HomeActionSizes | undefined, slot: HomeActionArtworkSlot, device: Device, engineSize: HomeActionSize, availableWidth = Infinity): HomeActionSize {
  const profile = sizes?.[slot] ?? (slot === 'home.bot-manage.artwork' ? sizes?.['home.bots.artwork'] : undefined);
  const width = profile?.[device]?.width ?? profile?.width ?? engineSize.width;
  const height = profile?.[device]?.height ?? profile?.height ?? engineSize.height;
  const scale = Math.min(1, Math.max(0, availableWidth) / width);
  return { width: width * scale, height: height * scale };
}
