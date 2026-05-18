import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Link } from 'react-router-dom';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

function FloatingShapes() {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Tetrahedron - Matematika */}
      <mesh position={[-3, 2, -2]}>
        <tetrahedronGeometry args={[1.2]} />
        <meshStandardMaterial color="#3B82F6" transparent opacity={0.4} wireframe />
      </mesh>
      
      {/* Sphere - Fisika */}
      <mesh position={[3, 1, -3]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#8B5CF6" transparent opacity={0.3} wireframe />
      </mesh>
      
      {/* Icosahedron - Kimia */}
      <mesh position={[0, 0, -1]}>
        <icosahedronGeometry args={[1.5]} />
        <meshStandardMaterial color="#06B6D4" transparent opacity={0.2} wireframe />
      </mesh>
      
      {/* Torus */}
      <mesh position={[4, -1, -4]} rotation={[0.5, 0, 0]}>
        <torusGeometry args={[1.5, 0.3, 16, 32]} />
        <meshStandardMaterial color="#10B981" transparent opacity={0.3} wireframe />
      </mesh>
      
      {/* Octahedron */}
      <mesh position={[-4, -2, -3]}>
        <octahedronGeometry args={[1]} />
        <meshStandardMaterial color="#F59E0B" transparent opacity={0.3} wireframe />
      </mesh>
    </group>
  );
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full bg-black overflow-hidden">
      {/* Three.js Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 2, 12], fov: 55 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} color="#3B82F6" intensity={0.8} />
          <pointLight position={[-5, -3, 3]} color="#8B5CF6" intensity={0.5} />
          <Stars radius={80} depth={50} count={5000} factor={4} saturation={0} fade speed={1.5} />
          <Suspense fallback={null}>
            <FloatingShapes />
          </Suspense>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} enablePan={false} />
        </Canvas>
      </div>

      {/* Konten */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="max-w-2xl bg-black/50 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border border-white/10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            <span className="text-blue-400">Ruang</span>{' '}
            <span className="text-purple-400">Kelas</span>
          </h1>
          <p className="text-xl text-white/70 mb-4">
            Bimbingan Belajar Matematika • Fisika • Kimia
          </p>
          <p className="text-lg text-white/80 mb-8 leading-relaxed">
            Belajar jadi lebih mudah dan menyenangkan bersama pengajar berpengalaman. 
            Tersedia program untuk SD, SMP, dan SMA secara online maupun offline.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/register" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold text-center shadow-lg transition duration-300"
            >
              Daftar Sekarang
            </Link>
            <Link 
              to="/levels" 
              className="border border-white/30 hover:border-white/50 text-white px-8 py-3 rounded-lg font-semibold text-center transition duration-300"
            >
              Lihat Program
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}