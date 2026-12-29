import { describe, expect, test } from 'bun:test';
import { readHomeComposition, readHomeActionSizes, resolveHomeComposition, homeCompositionFrame, homeCompositionMask, resolveHomeActionSize } from '../theme-home-contract';

describe('Home composition at the package boundary', () => {
  test('rejects unbounded and unknown placement data instead of emitting CSS', () => {
    for (const value of [{ default: { width: 2 } }, { default: { compact: { offsetX: -0.51 } } }, { desktop: { fade: 'url(x)' } }, { default: { anchor: 'left;display:none' } }, { classic: { regular: { height: Infinity } } }, { default: { regular: { compact: {} } } }, { default: { __proto__: null, unknown: true } }]) {
      expect(() => readHomeComposition(value)).toThrow();
    }
    expect(readHomeComposition(undefined)).toBeUndefined();
    expect(resolveHomeComposition(undefined, 'classic', 'compact')).toBeNull();
  });
  test('layout overrides device defaults and preserves independent axes', () => {
    const composition = readHomeComposition({ default: { width: 0.8, compact: { width: 0.9, offsetY: 0.1 } }, classic: { width: 0.6, compact: { anchor: 'top-left', height: 0.4 } } });
    const result = resolveHomeComposition(composition, 'classic', 'compact')!;
    expect(homeCompositionFrame(result, { width: 400, height: 800 })).toEqual({ width: 240, height: 320, left: 0, top: 80 });
    expect(resolveHomeComposition(composition, 'editorial', 'compact')?.width).toBe(0.9);
    expect(resolveHomeComposition(composition, 'stage', 'regular')?.width).toBe(0.8);
    expect(resolveHomeComposition({ desktop: { width: 0.5 } }, 'classic', 'regular')).toBeNull();
  });
  test('oversized right anchored art offsets relative to viewport, not image dimensions', () => {
    const placement = resolveHomeComposition({ default: { width: 1.5, height: 0.5, offsetX: 0.1 } }, 'classic', 'regular')!;
    expect(homeCompositionFrame(placement, { width: 1000, height: 800 })).toEqual({ width: 1500, height: 400, left: -400, top: 400 });
    expect(homeCompositionMask({ ...placement, fade: 'left', fadeStrength: 1 })).toBe('linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 55%, #000 100%)');
    expect(homeCompositionMask({ ...placement, anchor: 'top-left', fade: 'auto' })).toBe(homeCompositionMask({ ...placement, fade: 'right' }));
    expect(homeCompositionMask({ ...placement, anchor: 'top', fade: 'auto' })).toBe(homeCompositionMask({ ...placement, fade: 'bottom' }));
    expect(homeCompositionMask({ ...placement, fade: 'none' })).toBe('none');
  });
});

test('action artwork fits available width proportionally and resolves manage fallback per profile', () => {
  const sizes = readHomeActionSizes({ 'home.bots.artwork': { width: 200, height: 80, regular: { width: 300 } }, 'home.reply.artwork': { compact: { width: 120, height: 60 } } });
  expect(resolveHomeActionSize(sizes, 'home.bot-manage.artwork', 'regular', { width: 48, height: 48 }, 150)).toEqual({ width: 150, height: 40 });
  expect(resolveHomeActionSize(sizes, 'home.reply.artwork', 'compact', { width: 48, height: 48 }, 60)).toEqual({ width: 60, height: 30 });
  expect(resolveHomeActionSize({ ...sizes, 'home.bot-manage.artwork': { height: 32 } }, 'home.bot-manage.artwork', 'regular', { width: 48, height: 48 })).toEqual({ width: 48, height: 32 });
  expect(() => readHomeActionSizes({ 'home.reply.artwork': { width: 321 } })).toThrow();
  expect(() => readHomeActionSizes({ 'home.reply.artwork': { compact: { height: 0 } } })).toThrow();
});
