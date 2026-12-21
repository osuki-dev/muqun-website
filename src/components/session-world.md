# Muqun: a connected session workspace

The homepage is one continuous three-dimensional workspace. Native scrolling moves the camera between Agent Sessions, tool activity, the app, connected computers, themes and installation. Readable DOM content and controls sit above a single persistent canvas.

## Visual contract

- Keep the current default M icon. Navy #0c101e, cyan #00d9eb and rose #ff477e follow its palette.
- Use a perspective coordinate field, layered session surfaces and connection paths. The real product interface is the focal point.
- Session textures are actual Desktop captures. The connection core uses the current app icon. Existing mobile introduction footage remains available on phones.
- GSAP interpolates camera position and target, session orientation and connection packets from the same fractional chapter state. Pointer movement supplies restrained parallax. Scrolling remains native.
- Installation lives at the end of the homepage, with direct links from the header and opening section. Desktop usage documentation lives in Support. The old Desktop routes redirect to these sections.

## Camera endpoints

Perspective field of view: 38 degrees; no camera roll.

| Chapter      | Desktop position / target | Mobile position / target |
| ------------ | ------------------------- | ------------------------ |
| Welcome      | [8,4,17] / [-1,1.5,-1]    | [8,8,24] / [2,0,-2]      |
| Session      | [4,3,11] / [-.8,2,0]      | [5,7,20] / [2,0,0]       |
| Tools        | [-8,4,9] / [0,1,-2]       | [-8,7,19] / [-2,0,-2]    |
| App          | [10,3,5] / [3,1.5,-4]     | [11,7,16] / [4,0,-4]     |
| Connection   | [1,12,15] / [-1,0,-3]     | [1,15,22] / [1,0,-3]     |
| Themes       | [-9,5,16] / [2,2,-3]      | [-9,9,24] / [1,0,-3]     |
| Installation | [5,5,20] / [1,2,-3]       | [5,10,27] / [1,0,-3]     |

Scene graph: shader grid, sparse depth frames, two textured session panels, brand connection core, three paths, and instanced packets. No physical device models or studio environment maps.

## Runtime and accessibility

DPR is capped at 1.25 on phones and 1.5 on desktop. Rendering responds to scrolling, pointer movement and resizing; hidden tabs and offscreen content stop rendering. Geometry, materials and textures are disposed when the scene is retired. Reduced motion or unavailable WebGL leaves ordered content and real screenshots. A context loss retires the canvas and reveals the same fallback. Text, links, installation commands, theme browsing and downloads do not depend on WebGL.

## Verification

Local Chromium / Playwright checks cover the 1440px desktop layout and 390px phone layout, forward and reverse chapter scrolling, native installation links, copy-to-clipboard, reduced motion, and legacy Desktop redirects. Theme checks cover the live 97-item catalogue, search, detail navigation and cold reload, light/dark selection, copy link, return to list, and a local package preview. Type checking and the static build pass; theme hydration is checked again after building to catch development cache collisions.

Headless software WebGL reports 35 draw calls and 224 triangles at the opening camera position. This is scene complexity evidence, not a real-device GPU performance claim. Hardware GPU and physical-device performance remain unmeasured.
