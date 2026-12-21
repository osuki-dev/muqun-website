/**
 * Encodes Muqun Desktop screenshots for the site.
 *
 *   bun run shots:generate <dir-of-png-renders>
 *
 * The renders come from the Desktop binary itself, headless, with demo data
 * from its QA scenes and a scratch HOME so nothing of a real install is read:
 *
 *   HOME=$(mktemp -d) XDG_CONFIG_HOME=… XDG_DATA_HOME=… XDG_STATE_HOME=… \
 *   MUQUN_SCENE_WORKSPACE=/home/demo/shop \
 *     muqun-desktop --scene <scene> --snap <dir>/<name>-<light|dark>.png \
 *       --size 1600x1000 --scale 2 --theme <light|dark> --settle
 *
 * Desktop draws translucent surfaces (the desktop shows through), so each
 * render is flattened onto a plain backdrop before it is encoded; otherwise
 * the page behind the image would show through the sidebar. Every
 * `<name>-<light|dark>.png` becomes `public/shots/desktop/<name>-<scheme>.avif`
 * and `.webp` at 1600×1000.
 */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const source = process.argv[2];
if (!source) {
  console.error('usage: bun run shots:generate <dir-of-png-renders>');
  process.exit(1);
}

const out = 'public/shots/desktop';
const backdrop = { light: '#e7e2d8', dark: '#0f1316' } as const;

for (const file of readdirSync(source).filter((f) => /-(light|dark)\.png$/.test(f))) {
  const scheme = file.endsWith('-dark.png') ? 'dark' : 'light';
  const name = file.replace(/\.png$/, '');
  const flat = sharp(join(source, file))
    .resize(1600, 1000, { fit: 'cover', kernel: 'lanczos3' })
    .flatten({ background: backdrop[scheme] });
  const pixels = await flat.toBuffer();
  await sharp(pixels).webp({ quality: 82, effort: 6 }).toFile(join(out, `${name}.webp`));
  await sharp(pixels).avif({ quality: 58, effort: 6 }).toFile(join(out, `${name}.avif`));
  console.log(`${name}: webp + avif`);
}
