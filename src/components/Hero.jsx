import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Link } from 'react-router-dom';
import { Suspense, useRef } from 'react';
import { APP_NAME } from '../utils/constants';

function FloatingShapes() {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
    }
  });

  const shapes = [
    { geometry: 'tetrahedron', pos: [-3, 2, -2], size: 1.2, color: '#3B82F6', opacity: 0.35 },
    { geometry: 'sphere', pos: [3, 1, -3], size: 1, color: '#8B5CF6', opacity: 0.25 },
    { geometry: 'icosahedron', pos: [0, 0, -1], size: 1.5, color: '#06B6D4', opacity: 0.2 },
    { geometry: 'torus', pos: [4, -1, -4], size: [1.5, 0.3], color: '#10B981', opacity: 0.25 },
    { geometry: 'octahedron', pos: [-4, -2, -3], size: 1, color: '#F59E0B', opacity: 0.25 },
  ];

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => {
        const MeshComponent = shape.geometry === 'torus' 
          ? <torusGeometry args={shape.size} />
          : shape.geometry === 'tetrahedron'
          ? <tetrahedronGeometry args={[shape.size]} />
          : shape.geometry === 'icosahedron'
          ? <icosahedronGeometry args={[shape.size]} />
          : shape.geometry === 'octahedron'
          ? <octahedronGeometry args={[shape.size]} />
          : <sphereGeometry args={[shape.size, 32, 32]} />;

        return (
          <mesh key={i} position={shape.pos} rotation={shape.geometry === 'torus' ? [0.5, 0, 0] : [0, 0, 0]}>
            {MeshComponent}
            <meshStandardMaterial color={shape.color} transparent opacity={shape.opacity} wireframe />
          </mesh>
        );
      })}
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
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} enablePan={false} />
        </Canvas>
      </div>

      {/* Konten */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="max-w-2xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-white/80 text-sm">Pendaftaran Dibuka</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Selamat Datang di{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {APP_NAME}
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/70 mb-3">
            📐 Matematika • ⚡ Fisika • 🧪 Kimia
          </p>
          
          <p className="text-base sm:text-lg text-white/60 mb-8 max-w-xl mx-auto leading-relaxed">
            Bimbingan belajar profesional untuk SD, SMP, dan SMA. 
            Tersedia online via Zoom & Google Classroom, atau offline dengan pengajar datang ke rumah.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3.5 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Daftar Sekarang 🚀
            </Link>
            <Link
              to="/levels"
              className="border-2 border-white/30 hover:border-white/50 text-white px-8 py-3.5 rounded-xl font-semibold text-base backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
            >
              Lihat Program 📚
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}