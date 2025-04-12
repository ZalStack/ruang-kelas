import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Line } from '@react-three/drei';
import { Link } from 'react-router-dom';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

// Fungsi Sinus dan Kosinus
function SineWave({ color = 'cyan', offset = 0, type = 'sin' }) {
  const ref = useRef();
  const points = [];

  for (let i = -10; i <= 10; i += 0.1) {
    const y = type === 'cos' ? Math.cos(i + offset) : Math.sin(i + offset);
    points.push([i, y, 0]);
  }

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.z += 0.002;
    }
  });

  return (
    <Line ref={ref} points={points} color={color} lineWidth={1.5} />
  );
}

// Grid Matematik
function Grid() {
  return <gridHelper args={[40, 40, '#ffffff30', '#ffffff10']} position={[0, -2, 0]} />;
}

// Bola Transparan
function RotatingSphere() {
  const ref = useRef();
  useFrame(() => {
    ref.current.rotation.y += 0.002;
    ref.current.rotation.x += 0.001;
  });

  return (
    <mesh ref={ref} position={[0, 1.5, -2]}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial color="#38bdf8" transparent opacity={0.3} wireframe />
    </mesh>
  );
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full bg-black overflow-hidden">
      {/* Three.js Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 3, 10], fov: 60 }}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} color="#38bdf8" />
          <Stars radius={100} depth={60} count={8000} factor={4} saturation={0} fade speed={2} />
          <Suspense fallback={null}>
            <SineWave type="sin" color="#facc15" />
            <SineWave type="cos" color="#38bdf8" offset={1.5} />
            <Grid />
            <RotatingSphere />
          </Suspense>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} enablePan={false} />
        </Canvas>
      </div>

      {/* Konten Depan */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="max-w-2xl bg-black bg-opacity-40 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-white/20">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-md mb-4">
            <span className="text-cyan-400">Go</span>-<span className="text-yellow-400">Mat</span><br />
            Jago Belajar Matematika 
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed text-justify">
            Buktikan bahwa belajar matematika bisa menyenangkan, futuristik, dan penuh eksplorasi!
            Program kami mendukung siswa SD, SMP, hingga SMA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/register" 
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-center shadow-md transition duration-300"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
