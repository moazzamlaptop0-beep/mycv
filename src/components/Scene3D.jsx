import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Text, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

// Hoisted to module scope so these arrays aren't re-created on every render.
const CODE_COLORS = ["#60a5fa", "#818cf8", "#34d399", "#a78bfa", "#64748b"];
const CODE_SYMBOLS = [
  "<div />", "motion.div", "useState", "useEffect", "flex", "grid",
  "gap-8", "animate", "transform", "backdrop-blur", "rem", "rgba()",
  "Canvas", "WebGL", "UI/UX", "px-6", "opacity-100", "cubic-bezier",
  "clamp()", "import", "export", "Next.js", "Tailwind", "Three.js",
  "z-index", "@keyframes", "layout", "AnimatePresence",
];

// Camera constants shared by the Canvas, the intro dolly, and the
// frustum-size math below — one source of truth instead of three numbers
// that can quietly drift apart.
const CAMERA_FOV = 70;
const CAMERA_START_Z = 12.5;
const CAMERA_REST_Z = 9.2;

// Respect the OS-level "reduce motion" setting: freezes drift/float/orbit
// animation and skips the camera dolly, without hiding any content.
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

// Trims instance counts and drops the side vignette on small viewports —
// meaningfully lighter GPU load on phones without changing the desktop look.
function useIsCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setCompact(mq.matches);
    const handler = (e) => setCompact(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return compact;
}

// Visible width/height (in world units) of the camera frustum at a given
// world-space depth, based on the scene's resting camera position. Lets
// background elements size/position themselves against what's actually on
// screen, instead of fixed coordinates that clip on some aspect ratios and
// leave dead space on others.
function useVisibleFrustum(depthZ = 0) {
  const { size } = useThree();
  return useMemo(() => {
    const vFov = (CAMERA_FOV * Math.PI) / 180;
    const distance = CAMERA_REST_Z - depthZ;
    const height = 2 * Math.tan(vFov / 2) * distance;
    const width = height * (size.width / size.height);
    return { width, height };
  }, [size.width, size.height, depthZ]);
}

function MouseMovingCodeField({ reducedMotion, compact }) {
  const groupRef = useRef();
  const { width: frustumWidth, height: frustumHeight } = useVisibleFrustum(0);

  const instances = useMemo(() => {
    const count = compact ? 16 : 26; // fewer symbols on small screens
    // Spread across the actual visible frame instead of a fixed 20x12 box,
    // so symbols fill wide screens without bunching, and don't spawn
    // outside the frustum (and get clipped/wasted) on narrow ones.
    const spreadX = Math.min(frustumWidth * 0.92, 34);
    const spreadY = Math.min(frustumHeight * 0.85, 16);
    const halfX = spreadX / 2;
    // Clear band around the centerline for the headline/bubble — scales
    // down on narrow frames so it never eats the whole available spread.
    const keepOutX = Math.min(3.2, halfX * 0.4);
    const availableHalfX = Math.max(halfX - keepOutX, 0.4);

    return Array.from({ length: count }).map(() => {
      const zPos = (Math.random() - 0.5) * 6;
      const depthOpacity = 0.08 + ((zPos + 3) / 6) * 0.18;

      let x = keepOutX + Math.random() * availableHalfX;
      if (Math.random() < 0.5) x = -x;

      return {
        text: CODE_SYMBOLS[Math.floor(Math.random() * CODE_SYMBOLS.length)],
        position: [x, (Math.random() - 0.5) * spreadY, zPos],
        color: CODE_COLORS[Math.floor(Math.random() * CODE_COLORS.length)],
        size: (compact ? 0.2 : 0.25) + Math.random() * (compact ? 0.28 : 0.35),
        speed: 0.6 + Math.random() * 1.2,
        opacity: depthOpacity,
      };
    });
  }, [compact, frustumWidth, frustumHeight]);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const { x, y } = state.mouse;
    const targetRotationY = x * 0.35;
    const targetRotationX = -y * 0.35;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
  });

  return (
    <group ref={groupRef}>
      {instances.map((inst, i) => (
        <Float
          key={i}
          speed={reducedMotion ? 0 : inst.speed}
          rotationIntensity={reducedMotion ? 0 : 0.3}
          floatIntensity={reducedMotion ? 0 : 0.6}
        >
          <Text
            position={inst.position}
            color={inst.color}
            fontSize={inst.size}
            anchorX="center"
            anchorY="middle"
            fillOpacity={inst.opacity}
            letterSpacing={0.05}
          >
            {inst.text}
          </Text>
        </Float>
      ))}
    </group>
  );
}

// Orbit ring: a faint circular path plus a single glowing point tracing it.
function OrbitRing({ radius, tilt, spin, speed, color }) {
  const dotRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (dotRef.current) {
      dotRef.current.position.x = Math.cos(t * speed) * radius;
      dotRef.current.position.y = Math.sin(t * speed) * radius;
    }
  });

  return (
    <group rotation={[tilt, spin, 0]}>
      <mesh>
        <torusGeometry args={[radius, 0.006, 8, 96]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} />
      </mesh>
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

// Signature centerpiece: glowing wireframe chat bubble with tail. Pops in
// with an eased scale intro on mount, then settles into its idle sway/
// breathing loop — reads as the scene "arriving" rather than just appearing.
function ChatBubbleCore({ reducedMotion }) {
  const groupRef = useRef();
  const swayRef = useRef();
  const introStartRef = useRef(null);

  const bubbleEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(10, 5.6, 0.5)), []);
  const tailEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.ConeGeometry(0.4, 0.75, 3)), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (introStartRef.current === null) introStartRef.current = t;
    const elapsed = t - introStartRef.current;
    const introDuration = 1.6;
    const introProgress = reducedMotion ? 1 : Math.min(elapsed / introDuration, 1);
    const eased = 1 - Math.pow(1 - introProgress, 3); // easeOutCubic
    const introScale = 0.82 + eased * 0.18; // pops from 82% up to full size

    const { x, y } = state.mouse;
    if (groupRef.current && !reducedMotion) {
      const targetY = x * 0.15;
      const targetX = -y * 0.1;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.04);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.04);
    }
    if (swayRef.current) {
      if (!reducedMotion) {
        swayRef.current.rotation.y = Math.sin(t * 0.3) * 0.06;
        swayRef.current.rotation.z = Math.sin(t * 0.22 + 1) * 0.015;
      }
      const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 0.9) * 0.012;
      swayRef.current.scale.setScalar(pulse * introScale);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.1, -0.5]}>
      <group ref={swayRef}>
        <lineSegments geometry={bubbleEdges}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.55} />
        </lineSegments>
        <lineSegments geometry={bubbleEdges} scale={1.012}>
          <lineBasicMaterial color="#34d399" transparent opacity={0.18} />
        </lineSegments>

        {/* Speech-bubble tail, bottom-left, poking out past the frame */}
        <lineSegments geometry={tailEdges} position={[-3.6, -3.15, 0]} rotation={[0, 0, Math.PI]}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.6} />
        </lineSegments>
      </group>

      <Sparkles
        count={reducedMotion ? 30 : 65}
        scale={[9.5, 4.8, 1]}
        size={1.6}
        speed={reducedMotion ? 0 : 0.25}
        color="#818cf8"
        opacity={0.35}
      />

      <OrbitRing radius={4.7} tilt={0.55} spin={0.4} speed={reducedMotion ? 0 : 0.25} color="#818cf8" />
      <OrbitRing radius={5.5} tilt={-0.4} spin={-0.3} speed={reducedMotion ? 0 : -0.18} color="#34d399" />
      <OrbitRing radius={6.3} tilt={0.15} spin={0.6} speed={reducedMotion ? 0 : 0.14} color="#60a5fa" />
    </group>
  );
}

// Small right-side vignette: wireframe laptop with animated "typing" code
// lines, plus a simplified seated figure. Skipped on compact viewports.
// Position/scale now track the actual visible frame (useVisibleFrustum) so
// it never clips off the edge on narrower desktop widths and doesn't drift
// oddly far away on ultra-wide ones.
function CodingDeskScene({ reducedMotion }) {
  const deskGroupRef = useRef();
  const leftArmGroupRef = useRef();
  const rightArmGroupRef = useRef();
  const codeLineRefs = useRef([]);
  const { width: frustumWidth } = useVisibleFrustum(-0.5); // this group sits at world z = -0.5

  const deskEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.6, 0.08, 1.3)), []);
  const laptopBaseEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.3, 0.06, 0.9)), []);
  const laptopScreenEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.3, 0.85, 0.05)), []);
  const headEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.12, 0)), []);
  const torsoEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.5, 0.62, 0.3)), []);
  const armEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.06, 0.35, 0.06)), []);
  const chairEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.6, 0.06, 0.6)), []);

  const codeLines = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        y: 0.72 - i * 0.1,
        baseWidth: 0.25 + Math.random() * 0.55,
        color: ["#60a5fa", "#34d399", "#818cf8", "#a78bfa"][i % 4],
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Anchor to the right side of whatever's actually visible instead of a
    // fixed world x — stays fully on-frame on narrower desktop widths and
    // doesn't drift too far away on ultra-wide ones.
    if (deskGroupRef.current) {
      const halfWidth = frustumWidth / 2;
      const targetX = THREE.MathUtils.clamp(halfWidth - 2.4, 4.6, 8.4);
      const targetScale = THREE.MathUtils.clamp((halfWidth - 2) / 6.5, 0.65, 1);
      deskGroupRef.current.position.x = targetX;
      deskGroupRef.current.scale.setScalar(targetScale);
    }

    if (reducedMotion) {
      if (leftArmGroupRef.current) leftArmGroupRef.current.rotation.x = 1.0;
      if (rightArmGroupRef.current) rightArmGroupRef.current.rotation.x = 1.0;
      codeLineRefs.current.forEach((mesh) => {
        if (mesh) mesh.scale.x = 0.7;
      });
      if (deskGroupRef.current) deskGroupRef.current.position.y = -0.6;
      return;
    }

    if (leftArmGroupRef.current) leftArmGroupRef.current.rotation.x = 1.0 + Math.sin(t * 7) * 0.08;
    if (rightArmGroupRef.current) rightArmGroupRef.current.rotation.x = 1.0 + Math.sin(t * 7 + 1.4) * 0.08;

    codeLineRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cycle = ((t * 0.6 + i * 1.7) % 3.2) / 3.2;
      const w = cycle < 0.55 ? cycle / 0.55 : 1;
      mesh.scale.x = Math.max(0.04, w);
    });

    if (deskGroupRef.current) {
      deskGroupRef.current.position.y = -0.6 + Math.sin(t * 0.4) * 0.05;
    }
  });

  return (
    <group ref={deskGroupRef} position={[8.4, -0.6, -0.5]} rotation={[0, -0.35, 0]}>
      <lineSegments geometry={deskEdges}>
        <lineBasicMaterial color="#60a5fa" transparent opacity={0.5} />
      </lineSegments>

      <lineSegments geometry={laptopBaseEdges} position={[0, 0.07, 0.15]}>
        <lineBasicMaterial color="#60a5fa" transparent opacity={0.6} />
      </lineSegments>

      <group position={[0, 0.1, -0.3]} rotation={[-0.16, 0, 0]}>
        <lineSegments geometry={laptopScreenEdges} position={[0, 0.425, 0]}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.65} />
        </lineSegments>
        {codeLines.map((line, i) => (
          <mesh
            key={i}
            ref={(el) => (codeLineRefs.current[i] = el)}
            position={[-0.45 + line.baseWidth / 2, line.y, 0.03]}
          >
            <planeGeometry args={[line.baseWidth, 0.045]} />
            <meshBasicMaterial color={line.color} transparent opacity={0.75} />
          </mesh>
        ))}
      </group>

      <lineSegments geometry={chairEdges} position={[0, -0.35, 0.85]}>
        <lineBasicMaterial color="#34d399" transparent opacity={0.4} />
      </lineSegments>

      <group position={[0, 0.15, 0.85]}>
        <lineSegments geometry={headEdges} position={[0, 0.5, -0.05]}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.7} />
        </lineSegments>
        <lineSegments geometry={torsoEdges} position={[0, 0.18, 0]}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.6} />
        </lineSegments>

        <group ref={leftArmGroupRef} position={[-0.24, 0.38, 0.05]}>
          <lineSegments geometry={armEdges} position={[0, -0.175, 0]}>
            <lineBasicMaterial color="#818cf8" transparent opacity={0.55} />
          </lineSegments>
        </group>
        <group ref={rightArmGroupRef} position={[0.24, 0.38, 0.05]}>
          <lineSegments geometry={armEdges} position={[0, -0.175, 0]}>
            <lineBasicMaterial color="#818cf8" transparent opacity={0.55} />
          </lineSegments>
        </group>
      </group>
    </group>
  );
}

// Slow, sine-driven intensity drift plus a soft indigo rim light behind the
// bubble core — adds a subtle backlit glow that reads as more premium/lit.
function BreathingLights({ reducedMotion }) {
  const light1 = useRef();
  const light2 = useRef();
  const rim = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (light1.current) light1.current.intensity = reducedMotion ? 1.8 : 1.6 + Math.sin(t * 0.6) * 0.5;
    if (light2.current) light2.current.intensity = reducedMotion ? 0.9 : 0.7 + Math.sin(t * 0.5 + Math.PI / 2) * 0.4;
    if (rim.current) rim.current.intensity = reducedMotion ? 1.1 : 0.9 + Math.sin(t * 0.35 + 2) * 0.3;
  });

  return (
    <>
      <pointLight ref={light1} position={[12, 12, 10]} color="#3b82f6" />
      <pointLight ref={light2} position={[-12, -12, -10]} color="#10b981" />
      <pointLight ref={rim} position={[0, 0, -6]} intensity={0.9} color="#a78bfa" />
    </>
  );
}

// Cinematic entrance: camera starts pulled back and dollies in to its
// resting position over ~2.2s. Skips straight to the resting frame when
// reduced motion is preferred.
function CameraIntro({ reducedMotion }) {
  const { camera } = useThree();
  const startTimeRef = useRef(null);

  useEffect(() => {
    camera.position.z = reducedMotion ? CAMERA_REST_Z : CAMERA_START_Z;
  }, [reducedMotion, camera]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (startTimeRef.current === null) startTimeRef.current = t;
    const elapsed = t - startTimeRef.current;
    const duration = 2.2;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    camera.position.z = THREE.MathUtils.lerp(CAMERA_START_Z, CAMERA_REST_Z, eased);
  });

  return null;
}

const Scene3D = () => {
  const reducedMotion = usePrefersReducedMotion();
  const compact = useIsCompact();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 0.5, scale: 1 }}
      transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none"
    >
      {/* Soft vignette keeps the eye on the bubble core rather than the edges */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: "radial-gradient(ellipse at center, transparent 35%, rgba(3,3,3,0.55) 100%)",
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
        {/* Soft depth fog: distant symbols melt into the background instead
            of popping in/out, reinforcing the sense of depth on mouse-tilt */}
        <fog attach="fog" args={["#030303", 6, 17]} />
        <ambientLight intensity={1.2} />
        <BreathingLights reducedMotion={reducedMotion} />
        <CameraIntro reducedMotion={reducedMotion} />
        <MouseMovingCodeField reducedMotion={reducedMotion} compact={compact} />
        <ChatBubbleCore reducedMotion={reducedMotion} />
        {!compact && <CodingDeskScene reducedMotion={reducedMotion} />}
      </Canvas>
    </motion.div>
  );
};

export default Scene3D;