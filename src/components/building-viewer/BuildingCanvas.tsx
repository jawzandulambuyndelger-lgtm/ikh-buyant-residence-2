"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { BakeShadows, OrbitControls, useGLTF } from "@react-three/drei";
import type { OrbitControls as OrbitControlsType } from "three-stdlib";
import { Box3, Group, MathUtils, MOUSE, PCFShadowMap, Spherical, TOUCH, Vector3 } from "three";
import { createResidenceModel, disposeResidenceModel } from "./createResidenceModel";
import { RESIDENCE_MODEL, VIEW_PRESETS, type ViewerCommand } from "./config";

interface Props {
  command: ViewerCommand;
  autoRotate: boolean;
  visible: boolean;
  reducedMotion: boolean;
  onReady: () => void;
  onError: () => void;
  onInteract: () => void;
  label: string;
}

function Architecture() {
  const [model, setModel] = useState<Group | null>(null);
  useEffect(() => {
    const architecture = createResidenceModel();
    setModel(architecture);
    return () => disposeResidenceModel(architecture);
  }, []);
  return model ? <><primitive object={model} dispose={null} /><BakeShadows /></> : null;
}

function ArchitecturalAsset({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const [model] = useState(() => {
    const clone = scene.clone(true);
    clone.rotation.set(...RESIDENCE_MODEL.rotation);
    clone.updateMatrixWorld(true);
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const scale = RESIDENCE_MODEL.presentationWidth / Math.max(size.x, size.z, 1);
    const centre = bounds.getCenter(new Vector3());
    const wrapper = new Group();
    clone.position.set(-centre.x, -bounds.min.y, -centre.z);
    wrapper.add(clone);
    wrapper.scale.setScalar(scale);
    clone.traverse((object) => { object.castShadow = true; object.receiveShadow = true; });
    return wrapper;
  });
  // useGLTF owns the cached asset resources, so unmounting must not dispose them.
  return <><primitive object={model} dispose={null} /><BakeShadows /></>;
}

function CameraRig({ command, autoRotate, visible, reducedMotion, onReady, onError, onInteract, label }: Props) {
  const controls = useRef<OrbitControlsType>(null);
  const destination = useRef<Vector3 | null>(null);
  const ready = useRef(false);
  const previousSize = useRef("");
  const previousFit = useRef(1);
  const previousCommand = useRef<number | null>(null);
  const { camera, gl, size, invalidate } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", label);
    const lost = (event: Event) => { event.preventDefault(); onError(); };
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [gl, label, onError]);

  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    // Flush residual drag damping before applying an explicit camera command.
    const damping = c.enableDamping;
    c.enableDamping = false;
    c.update();
    c.enableDamping = damping;
    const sizeKey = `${size.width}:${size.height}`;
    const resized = previousSize.current !== sizeKey;
    const newCommand = previousCommand.current !== command.id;
    const portraitFit = Math.max(1, Math.min(1.9, 1.12 * size.height / Math.max(size.width, 1)));
    if (!newCommand && !resized) return;
    previousSize.current = sizeKey;
    previousCommand.current = command.id;
    if (!newCommand && resized) {
      // Preserve the explored angle when entering fullscreen or rotating a phone.
      destination.current = camera.position.clone().sub(c.target).multiplyScalar(portraitFit / previousFit.current).add(c.target);
    } else if (command.type.startsWith("orbit-")) {
      const spherical = new Spherical().setFromVector3(camera.position.clone().sub(c.target));
      if (command.type === "orbit-left") spherical.theta -= 0.18;
      if (command.type === "orbit-right") spherical.theta += 0.18;
      if (command.type === "orbit-up") spherical.phi = Math.max(c.minPolarAngle, spherical.phi - 0.12);
      if (command.type === "orbit-down") spherical.phi = Math.min(c.maxPolarAngle, spherical.phi + 0.12);
      destination.current = new Vector3().setFromSpherical(spherical).add(c.target);
    } else if (command.type === "zoom-in" || command.type === "zoom-out") {
      const offset = camera.position.clone().sub(c.target);
      const distance = MathUtils.clamp(offset.length() * (command.type === "zoom-in" ? 0.8 : 1.25), c.minDistance, c.maxDistance);
      destination.current = offset.setLength(distance).add(c.target);
    } else {
      const position = new Vector3(...VIEW_PRESETS[command.type as keyof typeof VIEW_PRESETS]);
      // Fit the complete site into a portrait viewport as well as a landscape one.
      position.sub(c.target).multiplyScalar(portraitFit).add(c.target);
      destination.current = position;
    }
    previousFit.current = portraitFit;
    if (reducedMotion || resized) {
      camera.position.copy(destination.current);
      destination.current = null;
      c.update();
    }
    invalidate();
  }, [command, size.width, size.height, camera, invalidate, reducedMotion]);

  useEffect(() => { if (visible) invalidate(); }, [autoRotate, visible, invalidate]);

  useFrame((_, delta) => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    if (destination.current && controls.current) {
      camera.position.lerp(destination.current, 1 - Math.exp(-delta * 5));
      if (camera.position.distanceTo(destination.current) < 0.05) {
        camera.position.copy(destination.current);
        destination.current = null;
      }
      controls.current.update();
      invalidate();
    }
    if (visible && autoRotate) invalidate();
  });

  return <OrbitControls
    ref={controls}
    makeDefault
    target={[0, 17, 0]}
    enabled={visible}
    enablePan={false}
    enableDamping={!reducedMotion}
    dampingFactor={0.075}
    rotateSpeed={0.5}
    zoomSpeed={0.8}
    minDistance={95}
    maxDistance={430}
    minPolarAngle={0.12}
    maxPolarAngle={Math.PI / 2 - 0.08}
    autoRotate={autoRotate && visible && !destination.current}
    autoRotateSpeed={0.4}
    mouseButtons={{ LEFT: MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.ROTATE }}
    touches={{ ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE }}
    onStart={() => { destination.current = null; onInteract(); }}
  />;
}

export default function BuildingCanvas(props: Props) {
  const [lowPower, setLowPower] = useState(false);
  useEffect(() => {
    setLowPower(window.matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency || 8) <= 4);
  }, []);
  return <Canvas
    shadows={{ type: PCFShadowMap }}
    dpr={[1, lowPower ? 1.25 : 1.75]}
    camera={{ position: [...VIEW_PRESETS.overview], fov: 42, near: 1, far: 1400 }}
    gl={{ antialias: true, alpha: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true }}
    frameloop={props.visible ? "demand" : "never"}
  >
    <color attach="background" args={["#e8ecec"]} />
    <fog attach="fog" args={["#e8ecec", 420, 1000]} />
    <hemisphereLight args={["#e2edf5", "#aaa58d", 2.5]} />
    <directionalLight
      position={[-90, 160, 90]}
      intensity={3.1}
      color="#fff3dd"
      castShadow
      shadow-mapSize={[lowPower ? 1024 : 2048, lowPower ? 1024 : 2048]}
      shadow-camera-left={-130}
      shadow-camera-right={130}
      shadow-camera-top={130}
      shadow-camera-bottom={-130}
      shadow-camera-near={1}
      shadow-camera-far={400}
      shadow-normalBias={0.12}
      shadow-bias={-0.00015}
    />
    <directionalLight position={[90, 70, -100]} intensity={0.9} color="#dbe8f5" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]} receiveShadow>
      <planeGeometry args={[2000, 2000]} />
      <meshStandardMaterial color="#d9dfdb" roughness={1} />
    </mesh>
    <Suspense fallback={null}>
      {RESIDENCE_MODEL.url ? <ArchitecturalAsset url={RESIDENCE_MODEL.url} /> : <Architecture />}
      <CameraRig {...props} />
    </Suspense>
  </Canvas>;
}
