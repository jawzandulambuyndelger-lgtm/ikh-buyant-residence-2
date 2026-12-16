/** Geometry is expressed in metres, with Y up and the site centred at the origin. */
export const RESIDENCE_MODEL = {
  // Set a public GLB/GLTF URL to replace the procedural architecture.
  // The viewer centres and scales the model to fit the same presentation space.
  url: null as string | null,
  rotation: [0, 0, 0] as [number, number, number],
  presentationWidth: 156,
  fallbackImage: "/images/03_hero_aerial_masterplan.webp",
};

export const SITE = { width: 156, depth: 111, floors: 16, floorHeight: 3 };

// Three paired residential wings and the single cross-wing visible in the site plan.
// These are presentation identifiers, not official block numbers.
export const BLOCKS = [
  { id: "west-a", x: -54, z: -9, rotation: Math.PI / 2 },
  { id: "west-b", x: -54, z: 27, rotation: Math.PI / 2 },
  { id: "central-a", x: 2, z: -9, rotation: Math.PI / 2 },
  { id: "central-b", x: 2, z: 27, rotation: Math.PI / 2 },
  { id: "east-a", x: 57, z: -9, rotation: Math.PI / 2 },
  { id: "east-b", x: 57, z: 27, rotation: Math.PI / 2 },
  { id: "cross-wing", x: -26, z: -38, rotation: 0 },
] as const;

export const VIEW_PRESETS = {
  overview: [136, 112, 160],
  front: [0, 82, 205],
  rear: [0, 82, -205],
  left: [-205, 82, 0],
  right: [205, 82, 0],
} as const;

export type ViewPreset = keyof typeof VIEW_PRESETS;
export type ViewerCommand = { id: number; type: ViewPreset | "zoom-in" | "zoom-out" | "orbit-left" | "orbit-right" | "orbit-up" | "orbit-down" };
