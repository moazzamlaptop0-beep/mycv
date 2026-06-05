import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

function MouseMovingCodeField() {
  const groupRef = useRef();
  
  const colors = ["#60a5fa", "#818cf8", "#34d399", "#a78bfa", "#64748b"]; 
  const symbols = [
    '<div />', 'motion.div', 'useState', 'useEffect', 'flex', 'grid', 
    'gap-8', 'animate', 'transform', 'backdrop-blur', 'rem', 'rgba()',
    'Canvas', 'WebGL', 'UI/UX', 'px-6', 'opacity-100', 'cubic-bezier', 
    'clamp()', 'import', 'export', 'Next.js', 'Tailwind', 'Three.js',
    'z-index', '@keyframes', 'layout', 'AnimatePresence'
  ];

  const instances = useMemo(() => {
    const count = 40; // Slightly increased density for a richer environment
    return Array.from({ length: count }).map(() => {
      const zPos = (Math.random() - 0.5) * 6;
      // Procedural depth opacity: Elements deeper in the screen are naturally fainter
      const depthOpacity = 0.12 + ((zPos + 3) / 6) * 0.25; 

      return {
        text: symbols[Math.floor(Math.random() * symbols.length)],
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 12,
          zPos
        ],
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 0.25 + Math.random() * 0.35,
        speed: 0.6 + Math.random() * 1.2,
        opacity: depthOpacity
      };
    });
  }, []);

  useFrame((state) => {
    const { x, y } = state.mouse;
    if (groupRef.current) {
      // Premium Eased Tracking: Transforms snappy changes into graceful drifting vectors
      const targetRotationY = x * 0.35;
      const targetRotationX = -y * 0.35;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {instances.map((inst, i) => (
        <Float 
          key={i} 
          speed={inst.speed} 
          rotationIntensity={0.3} 
          floatIntensity={0.6}
        >
          <Text
            position={inst.position}
            color={inst.color}
            fontSize={inst.size}
            font={undefined} 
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

const Scene3D = () => {
  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-50 select-none">
      <Canvas 
        camera={{ position: [0, 0, 7.5], fov: 70 }}
        shadows={false}
        onCreated={({ gl }) => {
          gl.setClearColor('#030303', 0);
        }}
      >
        <ambientLight intensity={1.2} />
        <pointLight position={[12, 12, 10]} intensity={2} color="#3b82f6" />
        <pointLight position={[-12, -12, -10]} intensity={1} color="#10b981" />
        <MouseMovingCodeField />
      </Canvas>
    </div>
  );
};

export default Scene3D;