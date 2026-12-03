import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { motion } from "framer-motion";

const CAMERA_FOV = 62;
const CAMERA_START_Z = 13.0;
const CAMERA_REST_Z = 9.4;

// Portfolio Palette: Warm Stone, Charcoal Ink, Deep Emerald & Coral Orange
const SURFACE_WARM = "#DDD8CE";
const INK_CHARCOAL = "#141413";
const EMERALD_CORE = "#047857";
const CORAL_ACCENT = "#FF5A36";

function useMotionAndViewportFlags() {
  const reducedRef = useRef(false);
  const compactRef = useRef(false);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactMq = window.matchMedia("(max-width: 768px)");

    reducedRef.current = motionMq.matches;
    compactRef.current = compactMq.matches;

    const onMotionChange = (e) => {
      reducedRef.current = e.matches;
    };
    const onCompactChange = (e) => {
      compactRef.current = e.matches;
    };

    motionMq.addEventListener("change", onMotionChange);
    compactMq.addEventListener("change", onCompactChange);

    return () => {
      motionMq.removeEventListener("change", onMotionChange);
      compactMq.removeEventListener("change", onCompactChange);
    };
  }, []);

  return { reducedRef, compactRef };
}

// 1. Central AI & Full-Stack Gyroscope Core
function DeveloperNeuralCore({ reducedRef }) {
  const rootRef = useRef();
  const outerShellRef = useRef();
  const innerCoreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  const {
    outerWireGeo,
    innerSolidGeo,
    innerWireGeo,
    ring1Geo,
    ring2Geo,
    ring3Geo,
    nodeGeo,
    inkLineMat,
    emeraldLineMat,
    coralLineMat,
    warmCoreMat,
    coralNodeMat,
    emeraldNodeMat,
  } = useMemo(() => {
    const icoOuter = new THREE.IcosahedronGeometry(1.55, 1);
    const outerWire = new THREE.EdgesGeometry(icoOuter);
    icoOuter.dispose();

    const octInner = new THREE.OctahedronGeometry(0.88, 0);
    const innerWire = new THREE.EdgesGeometry(octInner);

    const r1 = new THREE.TorusGeometry(2.35, 0.012, 8, 96);
    const r2 = new THREE.TorusGeometry(2.85, 0.01, 8, 110);
    const r3 = new THREE.TorusGeometry(3.35, 0.008, 8, 120);
    const nGeo = new THREE.OctahedronGeometry(0.085, 0);

    return {
      outerWireGeo: outerWire,
      innerSolidGeo: octInner,
      innerWireGeo: innerWire,
      ring1Geo: r1,
      ring2Geo: r2,
      ring3Geo: r3,
      nodeGeo: nGeo,
      inkLineMat: new THREE.LineBasicMaterial({
        color: INK_CHARCOAL,
        transparent: true,
        opacity: 0.62,
      }),
      emeraldLineMat: new THREE.LineBasicMaterial({
        color: EMERALD_CORE,
        transparent: true,
        opacity: 0.72,
      }),
      coralLineMat: new THREE.LineBasicMaterial({
        color: CORAL_ACCENT,
        transparent: true,
        opacity: 0.65,
      }),
      warmCoreMat: new THREE.MeshBasicMaterial({
        color: SURFACE_WARM,
        transparent: true,
        opacity: 0.78,
      }),
      coralNodeMat: new THREE.MeshBasicMaterial({ color: CORAL_ACCENT }),
      emeraldNodeMat: new THREE.MeshBasicMaterial({ color: EMERALD_CORE }),
    };
  }, []);

  useEffect(() => {
    return () => {
      outerWireGeo.dispose();
      innerSolidGeo.dispose();
      innerWireGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring3Geo.dispose();
      nodeGeo.dispose();
      inkLineMat.dispose();
      emeraldLineMat.dispose();
      coralLineMat.dispose();
      warmCoreMat.dispose();
      coralNodeMat.dispose();
      emeraldNodeMat.dispose();
    };
  }, [
    outerWireGeo,
    innerSolidGeo,
    innerWireGeo,
    ring1Geo,
    ring2Geo,
    ring3Geo,
    nodeGeo,
    inkLineMat,
    emeraldLineMat,
    coralLineMat,
    warmCoreMat,
    coralNodeMat,
    emeraldNodeMat,
  ]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pointer = state.pointer || state.mouse;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.35,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointer.y * 0.25,
        0.05
      );
    }

    if (reducedRef.current) return;

    if (outerShellRef.current) {
      outerShellRef.current.rotation.y = t * 0.18;
      outerShellRef.current.rotation.x = Math.sin(t * 0.15) * 0.22;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.35;
      innerCoreRef.current.rotation.z = t * 0.24;
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.42;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.31;
    if (ring3Ref.current) ring3Ref.current.rotation.z = t * 0.2;
  });

  return (
    <group ref={rootRef} position={[1.35, 0.15, -1.4]}>
      {/* Outer Geodesic Wireframe */}
      <lineSegments
        ref={outerShellRef}
        geometry={outerWireGeo}
        material={inkLineMat}
      />

      {/* Inner AI Octahedron Core */}
      <group ref={innerCoreRef}>
        <mesh geometry={innerSolidGeo} material={warmCoreMat} />
        <lineSegments geometry={innerWireGeo} material={emeraldLineMat} />
      </group>

      {/* Orbital Ring 1 — Emerald with Coral Data Packet */}
      <group ref={ring1Ref} rotation={[1.08, 0.38, 0]}>
        <mesh geometry={ring1Geo} material={emeraldLineMat} />
        <mesh
          position={[2.35, 0, 0]}
          geometry={nodeGeo}
          material={coralNodeMat}
        />
        <mesh
          position={[-2.35, 0, 0]}
          geometry={nodeGeo}
          material={emeraldNodeMat}
        />
      </group>

      {/* Orbital Ring 2 — Charcoal Ink with Emerald Satellite */}
      <group ref={ring2Ref} rotation={[-0.95, 0.55, 0.4]}>
        <mesh geometry={ring2Geo} material={inkLineMat} />
        <mesh
          position={[0, 2.85, 0]}
          geometry={nodeGeo}
          material={emeraldNodeMat}
        />
      </group>

      {/* Orbital Ring 3 — Coral Telemetry Ring */}
      <group ref={ring3Ref} rotation={[0.45, -0.82, 0.2]}>
        <mesh geometry={ring3Geo} material={coralLineMat} />
        <mesh
          position={[3.35, 0, 0]}
          geometry={nodeGeo}
          material={coralNodeMat}
        />
      </group>
    </group>
  );
}

// 2. 3D Neural Network & API Topology Graph
function NeuralConstellation({ reducedRef, compactRef }) {
  const groupRef = useRef();
  const nodesRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const nodeCount = compactRef.current ? 28 : 48;

  const { nodes, lineGeo, lineMat, nodeGeo, nodeMat } = useMemo(() => {
    const generated = Array.from({ length: nodeCount }, (_, i) => {
      const h1 = Math.sin(i * 19.31) * 43758.5453;
      const r1 = h1 - Math.floor(h1);
      const h2 = Math.sin(i * 47.17) * 24634.6345;
      const r2 = h2 - Math.floor(h2);
      const h3 = Math.sin(i * 91.73) * 19283.3746;
      const r3 = h3 - Math.floor(h3);

      return {
        x: (r1 * 2 - 1) * 9.5,
        y: (r2 * 2 - 1) * 5.2,
        z: (r3 * 2 - 1) * 3.2 - 1.2,
        phase: i * 0.7,
        scale: i % 5 === 0 ? 1.35 : 0.9,
        color:
          i % 6 === 0
            ? CORAL_ACCENT
            : i % 2 === 0
            ? EMERALD_CORE
            : INK_CHARCOAL,
      };
    });

    const linePositions = [];
    const maxDist = compactRef.current ? 3.8 : 3.4;

    for (let i = 0; i < generated.length; i++) {
      for (let j = i + 1; j < generated.length; j++) {
        const dx = generated[i].x - generated[j].x;
        const dy = generated[i].y - generated[j].y;
        const dz = generated[i].z - generated[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxDist) {
          linePositions.push(
            generated[i].x,
            generated[i].y,
            generated[i].z,
            generated[j].x,
            generated[j].y,
            generated[j].z
          );
        }
      }
    }

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );

    return {
      nodes: generated,
      lineGeo: lGeo,
      lineMat: new THREE.LineBasicMaterial({
        color: INK_CHARCOAL,
        transparent: true,
        opacity: 0.24,
      }),
      nodeGeo: new THREE.BoxGeometry(0.095, 0.095, 0.095),
      nodeMat: new THREE.MeshBasicMaterial({ color: "#ffffff" }),
    };
  }, [nodeCount, compactRef]);

  useEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    const tempColor = new THREE.Color();
    nodes.forEach((n, i) => {
      tempColor.set(n.color);
      mesh.setColorAt(i, tempColor);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodes]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
      lineMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
    };
  }, [lineGeo, lineMat, nodeGeo, nodeMat]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pointer = state.pointer || state.mouse;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.12,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.08,
        0.04
      );
    }

    const mesh = nodesRef.current;
    if (!mesh) return;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      dummy.position.set(n.x, n.y, n.z);

      if (!reducedRef.current) {
        dummy.rotation.set(t * 0.5 + n.phase, t * 0.4 + n.phase, 0);
        const pulse = 0.85 + Math.sin(t * 2.0 + n.phase) * 0.22;
        dummy.scale.setScalar(n.scale * pulse);
      } else {
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(n.scale);
      }

      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeo} material={lineMat} />
      <instancedMesh ref={nodesRef} args={[nodeGeo, nodeMat, nodeCount]} />
    </group>
  );
}

// 3. Minimalist 3D Code Bracket Glyphs (< /> & { })
function FloatingCodeBrackets({ reducedRef }) {
  const leftBracketRef = useRef();
  const rightBracketRef = useRef();

  const { bracketGeo, slashGeo, inkMat, coralMat, emeraldMat } = useMemo(() => {
    const bGeo = new THREE.BoxGeometry(0.55, 0.055, 0.055);
    const sGeo = new THREE.BoxGeometry(0.85, 0.045, 0.045);

    return {
      bracketGeo: bGeo,
      slashGeo: sGeo,
      inkMat: new THREE.MeshBasicMaterial({
        color: INK_CHARCOAL,
        transparent: true,
        opacity: 0.72,
      }),
      coralMat: new THREE.MeshBasicMaterial({
        color: CORAL_ACCENT,
        transparent: true,
        opacity: 0.85,
      }),
      emeraldMat: new THREE.MeshBasicMaterial({
        color: EMERALD_CORE,
        transparent: true,
        opacity: 0.8,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      bracketGeo.dispose();
      slashGeo.dispose();
      inkMat.dispose();
      coralMat.dispose();
      emeraldMat.dispose();
    };
  }, [bracketGeo, slashGeo, inkMat, coralMat, emeraldMat]);

  useFrame((state) => {
    if (reducedRef.current) return;
    const t = state.clock.getElapsedTime();

    if (leftBracketRef.current) {
      leftBracketRef.current.position.y = 2.15 + Math.sin(t * 0.9) * 0.22;
      leftBracketRef.current.rotation.y = Math.sin(t * 0.5) * 0.35;
    }
    if (rightBracketRef.current) {
      rightBracketRef.current.position.y = -2.05 + Math.cos(t * 0.85) * 0.22;
      rightBracketRef.current.rotation.y = Math.cos(t * 0.45) * 0.35;
    }
  });

  return (
    <group>
      {/* Top-Left "< />" Code Glyph */}
      <group
        ref={leftBracketRef}
        position={[-4.6, 2.15, -0.6]}
        rotation={[0.15, 0.3, 0.08]}
      >
        <mesh
          position={[-0.35, 0.16, 0]}
          rotation={[0, 0, 0.65]}
          geometry={bracketGeo}
          material={inkMat}
        />
        <mesh
          position={[-0.35, -0.16, 0]}
          rotation={[0, 0, -0.65]}
          geometry={bracketGeo}
          material={inkMat}
        />
        <mesh
          position={[0.18, 0, 0]}
          rotation={[0, 0, 1.18]}
          geometry={slashGeo}
          material={coralMat}
        />
        <mesh
          position={[0.68, 0.16, 0]}
          rotation={[0, 0, -0.65]}
          geometry={bracketGeo}
          material={inkMat}
        />
        <mesh
          position={[0.68, -0.16, 0]}
          rotation={[0, 0, 0.65]}
          geometry={bracketGeo}
          material={inkMat}
        />
      </group>

      {/* Bottom-Right "{ }" Object Glyph */}
      <group
        ref={rightBracketRef}
        position={[4.8, -2.05, -0.8]}
        rotation={[-0.12, -0.32, -0.06]}
      >
        <mesh
          position={[-0.28, 0.18, 0]}
          rotation={[0, 0, 0.75]}
          geometry={bracketGeo}
          material={emeraldMat}
        />
        <mesh
          position={[-0.28, -0.18, 0]}
          rotation={[0, 0, -0.75]}
          geometry={bracketGeo}
          material={emeraldMat}
        />
        <mesh
          position={[0.28, 0.18, 0]}
          rotation={[0, 0, -0.75]}
          geometry={bracketGeo}
          material={inkMat}
        />
        <mesh
          position={[0.28, -0.18, 0]}
          rotation={[0, 0, 0.75]}
          geometry={bracketGeo}
          material={inkMat}
        />
      </group>
    </group>
  );
}

// 4. Subtle Architectural Coordinate Grid Plane
function BlueprintFloor() {
  const gridHelper = useMemo(() => {
    const grid = new THREE.GridHelper(28, 28, EMERALD_CORE, INK_CHARCOAL);
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.14;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.14;
    }
    return grid;
  }, []);

  useEffect(() => {
    return () => {
      gridHelper.geometry.dispose();
      if (Array.isArray(gridHelper.material)) {
        gridHelper.material.forEach((m) => m.dispose());
      } else {
        gridHelper.material.dispose();
      }
    };
  }, [gridHelper]);

  return (
    <primitive
      object={gridHelper}
      position={[0, -3.5, -2]}
      rotation={[0.14, 0, 0]}
    />
  );
}

function CameraIntro({ reducedRef }) {
  const { camera } = useThree();
  const startTimeRef = useRef(null);

  useEffect(() => {
    camera.position.z = reducedRef.current ? CAMERA_REST_Z : CAMERA_START_Z;
  }, [reducedRef, camera]);

  useFrame((state) => {
    if (reducedRef.current) return;
    const t = state.clock.getElapsedTime();
    if (startTimeRef.current === null) startTimeRef.current = t;
    const elapsed = t - startTimeRef.current;
    const duration = 1.9;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    camera.position.z = THREE.MathUtils.lerp(
      CAMERA_START_Z,
      CAMERA_REST_Z,
      eased
    );
  });

  return null;
}

const Scene3D = () => {
  const { reducedRef, compactRef } = useMotionAndViewportFlags();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full h-full bg-transparent pointer-events-none select-none"
    >
      <Canvas
        camera={{ position: [0, 0, CAMERA_START_Z], fov: CAMERA_FOV }}
        shadows={false}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={1.2} />
        <CameraIntro reducedRef={reducedRef} />
        <DeveloperNeuralCore reducedRef={reducedRef} />
        <NeuralConstellation
          reducedRef={reducedRef}
          compactRef={compactRef}
        />
        <FloatingCodeBrackets reducedRef={reducedRef} />
        <BlueprintFloor />
      </Canvas>
    </motion.div>
  );
};

export default Scene3D;