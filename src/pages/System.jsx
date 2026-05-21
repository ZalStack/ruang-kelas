import { FEATURES } from '../utils/constants';

const ADDITIONAL_FEATURES = [
  'Belajar interaktif dan menyenangkan',
  'Membantu PR dan persiapan ujian sekolah',
  'Laporan perkembangan bulanan ke orang tua',
  'Fleksibel online (Google Meet/Zoom) & offline',
  'Pengajar berpengalaman 25+ tahun',
  'Mencakup Matematika, Fisika, dan Kimia',
  'Simulasi dan praktik untuk Fisika & Kimia',
];

export default function System() {
  return (
    <div className="py-20 mt-10">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Sistem Belajar</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Metode belajar yang efektif dan menyenangkan untuk menguasai Matematika, Fisika, dan Kimia.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {FEATURES.map((feature, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{feature.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Keunggulan */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">🌟 Keunggulan Ruang Kelas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            {ADDITIONAL_FEATURES.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-700">
                <span className="text-blue-500 flex-shrink-0">✓</span>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}