import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import FloatingGeometry from './FloatingGeometry.jsx';

function Starfield({ count = 5000 }) {
  const pointsRef = useRef(null);
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      values[i * 3] = (Math.random() - 0.5) * 18;
      values[i * 3 + 1] = (Math.random() - 0.5) * 10;
      values[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return values;
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.018;
    pointsRef.current.rotation.x += delta * 0.006;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.012} color="#b8f4ff" transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

export function DotField() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 55 }} dpr={[1, 1.6]}>
      <ambientLight intensity={0.7} />
      <Starfield count={900} />
    </Canvas>
  );
}

export default function ParticleBackground() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 62 }} dpr={[1, 1.8]}>
      <color attach="background" args={['#050512']} />
      <ambientLight intensity={0.55} />
      <pointLight position={[2, 2, 3]} intensity={2.2} color="#00d4ff" />
      <pointLight position={[-2, -1, 2]} intensity={1.2} color="#7c3aed" />
      <Starfield />
      <FloatingGeometry />
    </Canvas>
  );
}
