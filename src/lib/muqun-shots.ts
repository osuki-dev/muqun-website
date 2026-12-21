// The app screenshots the site still shows. Each name needs a light and a dark file in public/shots/.
export const MUQUN_SHOTS = {
  'screen-terminal-dark': { width: 660, height: 1435 },
  'screen-terminal-light': { width: 660, height: 1435 },
} as const;

export type MuqunShotName = keyof typeof MUQUN_SHOTS;

/**
 * A placement, without its mode suffix. The page asks for one of these and
 * gets both modes; only a name with a complete light/dark pair is offered.
 */
export type MuqunShotBase = MuqunShotName extends `${infer B}-${'light' | 'dark'}`
  ? B
  : never;
