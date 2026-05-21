import LevelCard from '../components/LevelCard';
import { LEVELS } from '../utils/constants';

export default function Levels() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 py-20 mt-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Program Belajar</h1>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            8 Level penguasaan yang dirancang sistematis dari dasar hingga mahir untuk Matematika, Fisika, dan Kimia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEVELS.map((level, index) => (
            <LevelCard
              key={index}
              title={level.title}
              subjects={level.subjects}
              description={level.desc}
              duration={level.duration}
              target={level.target}
              index={index + 1}
            />
          ))}
        </div>

        {/* Info Kenaikan Level */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 max-w-2xl mx-auto">
          <div className="text-4xl mb-4">📈</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Sistem Kenaikan Level</h3>
          <p className="text-gray-600 leading-relaxed">
            Setiap 4 bulan diadakan ujian kenaikan level yang komprehensif. 
            Siswa yang dinyatakan lulus berhak naik ke level berikutnya untuk mempelajari materi yang lebih lanjut.
          </p>
        </div>
      </div>
    </div>
  );
}