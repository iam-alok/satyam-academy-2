import { useRef } from 'react';
import { Float } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

const shapes = [
  { type: 'icosahedron', position: [-3.2, 1.8, -1], color: '#00d4ff', speed: 0.28 },
  { type: 'torus', position: [3, -0.7, -1.6], color: '#7c3aed', speed: 0.2 },
  { type: 'octahedron', position: [1.8, 2.3, -2.4], color: '#ffd700', speed: 0.18 },
];

function Shape({ shape }) {
  const ref = useRef(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * shape.speed;
    ref.current.rotation.y += delta * (shape.speed + 0.08);
  });

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={shape.position}>
        {shape.type === 'icosahedron' && <icosahedronGeometry args={[0.78, 0]} />}
        {shape.type === 'torus' && <torusGeometry args={[0.7, 0.2, 24, 80]} />}
        {shape.type === 'octahedron' && <octahedronGeometry args={[0.78, 0]} />}
        <meshStandardMaterial
          color={shape.color}
          emissive={shape.color}
          emissiveIntensity={0.8}
          roughness={0.35}
          metalness={0.65}
          transparent
          opacity={0.45}
        />
      </mesh>
    </Float>
  );
}

export default function FloatingGeometry() {
  return shapes.map((shape) => <Shape key={`${shape.type}-${shape.color}`} shape={shape} />);
}
