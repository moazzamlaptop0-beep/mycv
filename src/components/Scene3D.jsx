import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { motion } from "framer-motion";

const CAMERA_FOV = 72;
const CAMERA_START_Z = 13.5;
const CAMERA_REST_Z = 9.5;

// Warm grey & stone plates with clean charcoal/ink outline lines
const PLATE_WARM_LIGHT = "#DDD8CE";
const PLATE_WARM_MID = "#CEC8BC";
const PLATE_WARM_DARK = "#B8B2A5";
const INK_OUTLINE = "#141413";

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

// Full-page 3D pixel plates in warm grey tones
function FullPagePixelPlateField({ reducedRef, compactRef }) {
  const instancedPlatesRef = useRef();
  const groupRef = useRef();
  const count = compactRef.current ? 54 : 110;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const plateGeo = useMemo(() => new THREE.BoxGeometry(1, 1, 0.14), []);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(plateGeo), [plateGeo]);

  const plateMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.88,
      }),
    []
  );

  const edgeMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: INK_OUTLINE,
        transparent: true,
        opacity: 0.75,
      }),
    []
  );

  const pixels = useMemo(() => {
    const cols = compactRef.current ? 9 : 14;
    const rows = compactRef.current ? 6 : 8;

    return Array.from({ length: count }, (_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols) % rows;

      const hashA = Math.sin(i * 12.9898) * 43758.5453;
      const randA = hashA - Math.floor(hashA);
      const hashB = Math.sin(i * 78.233) * 24634.6345;
      const randB = hashB - Math.floor(hashB);

      const normX = (col / Math.max(cols - 1, 1)) * 2 - 1;
      const normY = (row / Math.max(rows - 1, 1)) * 2 - 1;

      const baseX = normX * 9.8 + (randA - 0.5) * 1.1;
      const baseY = normY * 5.6 + (randB - 0.5) * 0.9;
      const baseZ = ((i % 5) - 2) * 0.95;

      return {
        baseX,
        baseY,
        baseZ,
        size: 0.2 + (i % 4) * 0.07,
        speed: 0.7 + (i % 5) * 0.22,
        phase: i * 0.55,
        colorHex:
          i % 3 === 0
            ? PLATE_WARM_LIGHT
            : i % 3 === 1
            ? PLATE_WARM_MID
            : PLATE_WARM_DARK,
      };
    });
  }, [count, compactRef]);

  useEffect(() => {
    const mesh = instancedPlatesRef.current;
    if (!mesh) return;
    const tempColor = new THREE.Color();
    pixels.forEach((px, i) => {
      tempColor.set(px.colorHex);
      mesh.setColorAt(i, tempColor);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [pixels]);

  useEffect(() => {
    return () => {
      plateGeo.dispose();
      edgeGeo.dispose();
      plateMat.dispose();
      edgeMat.dispose();
    };
  }, [plateGeo, edgeGeo, plateMat, edgeMat]);

  useFrame((state) => {
    const mesh = instancedPlatesRef.current;
    if (!mesh) return;

    const t = state.clock.getElapsedTime();
    const reducedMotion = reducedRef.current;
    const { x: mx, y: my } = state.mouse;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mx * 0.14,
        0.045
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -my * 0.1,
        0.045
      );
    }

    for (let i = 0; i < pixels.length; i++) {
      const px = pixels[i];

      const waveY = reducedMotion
        ? 0
        : Math.sin(t * px.speed + px.phase + px.baseX * 0.25) * 0.28;
      const waveX = reducedMotion
        ? 0
        : Math.cos(t * (px.speed * 0.7) + px.phase) * 0.14;

      dummy.position.set(px.baseX + waveX, px.baseY + waveY, px.baseZ);

      if (!reducedMotion) {
        dummy.rotation.set(
          Math.sin(t * 0.6 + px.phase) * 0.25,
          Math.cos(t * 0.5 + px.phase) * 0.25,
          Math.sin(t * 0.4 + px.phase) * 0.12
        );
      } else {
        dummy.rotation.set(0, 0, 0);
      }

      const pulse = reducedMotion
        ? 1
        : 0.86 + Math.sin(t * 2.2 + px.phase) * 0.2;
      dummy.scale.setScalar(px.size * pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      const childLine = mesh.children[i];
      if (childLine) {
        childLine.position.copy(dummy.position);
        childLine.rotation.copy(dummy.rotation);
        childLine.scale.copy(dummy.scale);
      }
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={instancedPlatesRef}
        args={[plateGeo, plateMat, count]}
      >
        {pixels.map((_, idx) => (
          <lineSegments key={idx} geometry={edgeGeo} material={edgeMat} />
        ))}
      </instancedMesh>
    </group>
  );
}

// 3D Pixel Plate Cluster in warm grey tones
function PixelVoxelCluster({ reducedRef }) {
  const clusterRef = useRef();

  const plateGeo = useMemo(() => new THREE.BoxGeometry(0.42, 0.42, 0.12), []);
  const plateMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: PLATE_WARM_MID,
        transparent: true,
        opacity: 0.78,
      }),
    []
  );

  const wireGeo = useMemo(() => {
    const g = new THREE.BoxGeometry(0.425, 0.425, 0.125);
    const e = new THREE.EdgesGeometry(g);
    g.dispose();
    return e;
  }, []);

  const offsets = useMemo(
    () => [
      [-0.5, 0.5, 0],
      [0, 0.5, 0],
      [0.5, 0.5, 0],
      [-0.5, 0, 0.4],
      [0.5, 0, -0.4],
      [-0.5, -0.5, 0],
      [0, -0.5, 0],
      [0.5, -0.5, 0],
      [0, 0, 0.5],
      [0, 0, -0.5],
    ],
    []
  );

  useEffect(() => {
    return () => {
      plateGeo.dispose();
      plateMat.dispose();
      wireGeo.dispose();
    };
  }, [plateGeo, plateMat, wireGeo]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!clusterRef.current || reducedRef.current) return;

    clusterRef.current.rotation.y = t * 0.28 + state.mouse.x * 0.35;
    clusterRef.current.rotation.x =
      Math.sin(t * 0.22) * 0.3 - state.mouse.y * 0.25;
  });

  return (
    <group ref={clusterRef} position={[0, 0.1, -1.2]} scale={1.35}>
      {offsets.map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh geometry={plateGeo} material={plateMat} />
          <lineSegments geometry={wireGeo}>
            <lineBasicMaterial color={INK_OUTLINE} transparent opacity={0.75} />
          </lineSegments>
        </group>
      ))}
    </group>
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
      animate={{ opacity: 0.9, scale: 1 }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ backgroundColor: "#E7E4DD" }}
      className="w-full h-full bg-[#E7E4DD] pointer-events-none select-none"
    >
      <Canvas
        camera={{ position: [0, 0, CAMERA_START_Z], fov: CAMERA_FOV }}
        shadows={false}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor("#E7E4DD", 1);
        }}
      >
        <ambientLight intensity={1.2} />
        <CameraIntro reducedRef={reducedRef} />
        <PixelVoxelCluster reducedRef={reducedRef} />
        <FullPagePixelPlateField
          reducedRef={reducedRef}
          compactRef={compactRef}
        />
      </Canvas>
    </motion.div>
  );
};

export default Scene3D;