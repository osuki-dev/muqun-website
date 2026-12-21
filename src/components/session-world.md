# Muqun: the session observatory

The homepage is one continuous three-dimensional workspace. Scroll travels from the whole system into a live agent conversation, around its tool activity, across to the app, through the themes collection, and back out to the connected workspace. There is no laptop illustration and no separate 3D hero widget.

## Visual contract

- Use the existing default M icon, unchanged. Navy #0c101e, cyan #00d9eb, rose #ff477e; cool neutral metal, white typography.
- A single architectural plinth joins every station. Machined edges, inset channels, and grounded frames supply detail. No particle cloud, spinning ornament, generic floating laptop, or decorative star field.
- All product UI shown as evidence comes from actual Desktop captures. The mobile station carries the real brand icon until suitable native session captures exist.
- Perspective camera 36 degrees, zero roll. Native scrolling controls one fractional chapter state. GSAP interpolates camera, target, illumination and scene focus together.
- Real DOM headings and actions stay outside the canvas. Every chapter remains available without WebGL, with reduced motion or after context loss.

## Chapters and camera endpoints

| Chapter | Spatial change | Desktop position / target | Phone position / target |
|---|---|---|---|
| Welcome | Whole connected workspace, central session upright | [11,7,15] / [-1,1,0] | [10,10,23] / [1,0,0] |
| Session | Move close to the real conversation surface | [6,4,9] / [-1,2,0] | [3,7,17] / [0,0,0] |
| Tools | Orbit to inspect grouped execution and changes | [-8,5,8] / [1,1,0] | [-9,8,18] / [0,0,0] |
| App | Travel to the mobile companion station | [8,4,6] / [3,1,0] | [11,7,15] / [2,0,0] |
| Connection | Rise above the connected stations | [0,13,12] / [0,0,0] | [0,16,17] / [0,0,0] |
| Themes | Orbit behind the connected stations; six live catalogue previews | [-10,8,17] / [2,1,0] | [-9,11,23] / [0,0,0] |
| Download | Frontal full installation | [0,7,18] / [0,1,0] | [0,11,24] / [0,0,0] |

Scene graph: environment (studio reflections, floor, fog), architecture (plinth, grooves, rails), session station (real texture, frame, support), tool station (real screen), mobile station (current icon, machined body), network paths (curves anchored to stations). One renderer and shared materials.

## Runtime and accessibility

DPR capped at 1.25 on phones, 1.5 on desktop. Render on scroll/resize/pointer updates, not an endless ambient loop. Geometry and texture ownership is disposed once; hidden tabs and offscreen story do not render. Mobile has distinct camera endpoints and bottom-positioned text; no wheel interception. All navigation is native anchors. Reduced motion shows ordered static content and authentic screenshots. Optional debug measurements are exposed only in development.

## Verification

Build, types and static-link checks must pass. Browser host currently unavailable: endpoint composition, reverse-scroll seams, GPU performance and real-device responsiveness remain unverified. These are not claimed as passed.
