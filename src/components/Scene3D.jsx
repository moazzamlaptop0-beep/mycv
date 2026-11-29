import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

const CAMERA_FOV = 70;
const CAMERA_START_Z = 12.5;
const CAMERA_REST_Z = 9.2;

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

// Gyroscopic Torus Knot + tilted outer rings
function GyroscopicTorusRig({ reducedRef }) {
  const rootRef = useRef();
  const knotRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const introStartRef = useRef(null);

  const knotEdges = useMemo(() => {
    const geo = new THREE.TorusKnotGeometry(1.45, 0.36, 96, 16, 2, 3);
    const edges = new THREE.EdgesGeometry(geo, 18);
    geo.dispose();
    return edges;
  }, []);

  const ringAGeo = useMemo(() => new THREE.TorusGeometry(3.2, 0.012, 12, 100), []);
  const ringBGeo = useMemo(() => new THREE.TorusGeometry(4.1, 0.01, 12, 100), []);

  useEffect(() => {
    return () => {
      knotEdges.dispose();
      ringAGeo.dispose();
      ringBGeo.dispose();
    };
  }, [knotEdges, ringAGeo, ringBGeo]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const reducedMotion = reducedRef.current;

    if (introStartRef.current === null) introStartRef.current = t;
    const elapsed = t - introStartRef.current;
    const introProgress = reducedMotion ? 1 : Math.min(elapsed / 1.8, 1);
    const eased = 1 - Math.pow(1 - introProgress, 3);
    const introScale = 0.78 + eased * 0.22;

    const { x, y } = state.mouse;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        x * 0.24,
        0.045
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -y * 0.18,
        0.045
      );
      rootRef.current.scale.setScalar(introScale);
    }

    if (knotRef.current && !reducedMotion) {
      knotRef.current.rotation.x = t * 0.22;
      knotRef.current.rotation.y = t * 0.31;
    }

    if (ringARef.current && !reducedMotion) {
      ringARef.current.rotation.x = 0.7 + Math.sin(t * 0.35) * 0.25;
      ringARef.current.rotation.y = t * 0.18;
    }

    if (ringBRef.current && !reducedMotion) {
      ringBRef.current.rotation.x = -0.55 + Math.cos(t * 0.28) * 0.25;
      ringBRef.current.rotation.z = -t * 0.14;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.1, -0.6]}>
      <group ref={knotRef}>
        <lineSegments geometry={knotEdges}>
          <lineBasicMaterial color="#34d399" transparent opacity={0.45} />
        </lineSegments>
      </group>

      <mesh ref={ringARef} geometry={ringAGeo} rotation={[0.7, 0.2, 0]}>
        <meshBasicMaterial color="#2dd4bf" transparent opacity={0.28} />
      </mesh>

      <mesh ref={ringBRef} geometry={ringBGeo} rotation={[-0.55, 0, 0.4]}>
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.22} />
      </mesh>

      <Sparkles
        count={reducedRef.current ? 28 : 70}
        scale={[10, 6.5, 4]}
        size={1.55}
        speed={reducedRef.current ? 0 : 0.24}
        color="#34d399"
        opacity={0.36}
      />
    </group>
  );
}

// Floating geometric shards orbiting smoothly across the frame
function FloatingShardField({ reducedRef, compactRef }) {
  const shardRefs = useRef({});
  const shardCount = compactRef.current ? 12 : 22;

  const shards = useMemo(() => {
    return Array.from({ length: shardCount }, (_, i) => {
      const angle = (i / shardCount) * Math.PI * 2;
      const radiusX = 3.2 + (i % 4) * 1.45;
      const radiusY = 1.6 + (i % 3) * 1.25;
      return {
        id: `shard-${i}`,
        angle,
        radiusX,
        radiusY,
        z: ((i % 5) - 2) * 0.75,
        speed: 0.18 + (i % 5) * 0.045,
        size: 0.055 + (i % 3) * 0.025,
        isTetra: i % 2 === 0,
        color: i % 3 === 0 ? "#34d399" : i % 3 === 1 ? "#2dd4bf" : "#38bdf8",
      };
    });
  }, [shardCount]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const reducedMotion = reducedRef.current;

    for (const shard of shards) {
      const mesh = shardRefs.current[shard.id];
      if (!mesh) continue;

      const currentAngle = reducedMotion ? shard.angle : shard.angle + t * shard.speed;
      const x = Math.cos(currentAngle) * shard.radiusX;
      const y = Math.sin(currentAngle * 1.3) * shard.radiusY;
      mesh.position.set(x, y, shard.z);

      if (!reducedMotion) {
        mesh.rotation.x = t * 0.6 + shard.angle;
        mesh.rotation.y = t * 0.45;
      }
    }
  });

  return (
    <group position={[0, 0.15, 0.1]}>
      {shards.map((shard) => (
        <mesh
          key={shard.id}
          ref={(el) => {
            shardRefs.current[shard.id] = el;
          }}
          position={[
            Math.cos(shard.angle) * shard.radiusX,
            Math.sin(shard.angle * 1.3) * shard.radiusY,
            shard.z,
          ]}
          scale={shard.size}
        >
          {shard.isTetra ? (
            <tetrahedronGeometry args={[1, 0]} />
          ) : (
            <octahedronGeometry args={[1, 0]} />
          )}
          <meshBasicMaterial color={shard.color} transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  );
}

// Expanding concentric pulse rings
function PulseWaveRings({ reducedRef }) {
  const pulseRefs = useRef({});

  const pulses = useMemo(
    () => [
      { id: "pulse-alpha", offset: 0, color: "#34d399" },
      { id: "pulse-beta", offset: 0.33, color: "#2dd4bf" },
      { id: "pulse-gamma", offset: 0.66, color: "#38bdf8" },
    ],
    []
  );

  const ringGeo = useMemo(() => new THREE.RingGeometry(1.15, 1.18, 72), []);

  useEffect(() => {
    return () => {
      ringGeo.dispose();
    };
  }, [ringGeo]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const reducedMotion = reducedRef.current;

    for (const pulse of pulses) {
      const mesh = pulseRefs.current[pulse.id];
      if (!mesh) continue;

      if (reducedMotion) {
        mesh.scale.setScalar(2.4);
        mesh.material.opacity = 0.12;
        continue;
      }

      const progress = ((t * 0.22 + pulse.offset) % 1);
      const scale = 1 + progress * 4.2;
      mesh.scale.setScalar(scale);
      mesh.material.opacity = (1 - progress) * 0.24;
    }
  });

  return (
    <group position={[0, 0.1, -1.4]}>
      {pulses.map((pulse) => (
        <mesh
          key={pulse.id}
          ref={(el) => {
            pulseRefs.current[pulse.id] = el;
          }}
          geometry={ringGeo}
        >
          <meshBasicMaterial
            color={pulse.color}
            transparent
            opacity={0.18}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function BreathingLights({ reducedRef }) {
  const light1 = useRef();
  const light2 = useRef();
  const rim = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const reducedMotion = reducedRef.current;

    if (light1.current) {
      light1.current.intensity = reducedMotion ? 1.6 : 1.5 + Math.sin(t * 0.65) * 0.45;
    }
    if (light2.current) {
      light2.current.intensity = reducedMotion ? 1.0 : 0.85 + Math.sin(t * 0.5 + 1.2) * 0.35;
    }
    if (rim.current) {
      rim.current.intensity = reducedMotion ? 1.0 : 0.85 + Math.sin(t * 0.4 + 2) * 0.25;
    }
  });

  return (
    <>
      <pointLight ref={light1} position={[10, 10, 8]} color="#10b981" />
      <pointLight ref={light2} position={[-10, -8, -8]} color="#2dd4bf" />
      <pointLight ref={rim} position={[0, 2, -6]} intensity={0.85} color="#38bdf8" />
    </>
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
    const duration = 2.1;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    camera.position.z = THREE.MathUtils.lerp(CAMERA_START_Z, CAMERA_REST_Z, eased);
  });

  return null;
}

const Scene3D = () => {
  const { reducedRef, compactRef } = useMotionAndViewportFlags();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 0.75, scale: 1 }}
      transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none"
    >
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 42%, rgba(3,3,3,0.52) 100%)",
        }}
      />

      <Canvas
        camera={{ position: [0, 0, CAMERA_START_Z], fov: CAMERA_FOV }}
        shadows={false}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor("#030303", 0);
        }}
      >
        <fog attach="fog" args={["#030303", 7, 18]} />
        <ambientLight intensity={1.2} />
        <BreathingLights reducedRef={reducedRef} />
        <CameraIntro reducedRef={reducedRef} />
        <PulseWaveRings reducedRef={reducedRef} />
        <GyroscopicTorusRig reducedRef={reducedRef} />
        <FloatingShardField reducedRef={reducedRef} compactRef={compactRef} />
      </Canvas>
    </motion.div>
  );
};

export default Scene3D;