# Residence exterior viewer

The homepage section at `/#project-360` uses React Three Fiber, Three.js and Drei OrbitControls. Opening the experience downloads the renderer on demand. The existing homepage, apartment catalogue, calculator and routes are preserved.

## Architectural source and limitations

The uploaded image archive was inspected before modelling. Neither the project nor the archive contained GLB, GLTF, FBX or OBJ assets. No video was included with this request.

The procedural model follows the aerial and top-down plans, with three paired residential wings and one perpendicular wing, for seven blocks of 16 floors. It reproduces the visible cream and pale yellow walls, mustard stair cores and podiums, orange floor bands, projecting glazed balcony columns, flat roofs, courtyard, sports podium and parking court.

Geometry is an approximation inferred from the images. Exact dimensions, hidden elevations, window counts, landscaping and construction details cannot be established from the supplied renders. Block identifiers describe positions within the presentation and are not official sales or construction block numbers. Camera directions refer to the displayed model and do not claim geographic orientation.

Source images are retained in `assets/architectural-reference/ikh_buyant_residence2_t3_reference_images`. The existing aerial image supplies the initial poster and WebGL fallback. The viewer identifies the procedural geometry as an approximation in both supported languages.

## Integrating an architectural GLB

1. Add the optimized GLB under `public/models/`.
2. Set `RESIDENCE_MODEL.url` in `src/components/building-viewer/config.ts` to its public URL, for example `/models/residence.glb`.
3. Set `RESIDENCE_MODEL.rotation` if needed. The viewer expects Y up.
4. The asset is automatically centred, grounded and scaled to the presentation width. Include the complex and its site within the asset, excluding unrelated distant surroundings.
5. Check every camera preset, zoom limit and portrait composition with the replacement model.

The loader uses the same scene, lighting, controls, transitions, fullscreen interface and fallback. GLTF resources remain owned by Drei's loader cache. Procedural geometry and materials are disposed on unmount.

## Interaction and performance

- Mouse drag and one-finger touch orbit horizontally and vertically through all sides.
- Wheel and two-finger pinch zoom within limits that prevent entering the building or crossing the ground.
- Named views, reset, zoom buttons and optional slow rotation are provided.
- Arrow keys orbit, plus and minus zoom, and Home or 0 reset when the viewer has focus.
- Fullscreen uses the browser API when available, with an accessible full-window overlay otherwise. Escape closes the overlay and focus returns to its previous control.
- Camera commands ease smoothly. Reduced motion uses immediate transitions. Automatic rotation begins only when requested.
- Rendering uses a demand loop, stops off screen or in background tabs, and caches static shadows. Facade details use instanced meshes. The model contains about 15,400 instances in 26 mesh batches.
- Device pixel ratio and shadow resolution are reduced on narrow screens and devices with four or fewer logical processors.
- Renderer initialization errors and lost WebGL contexts show an architectural image and retry action.

## Verification

Run `npm run test:viewer` for model integrity, resource disposal and Chromium interaction tests. Install the browser with `npx playwright install chromium` on a new machine. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` can select an existing Chromium installation.

Run `npm run lint` and `npm run build` for source and production checks. Development uses `.next-dev`, while production builds use `.next`, so running a build preserves the development server's CSS and chunk files. `NEXT_DIST_DIR` can override either output directory. The admin integration tests use a production build created with `NEXT_DIST_DIR=.next-verify`.
