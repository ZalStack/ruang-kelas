import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import { Link } from 'react-router-dom';
import { SUBJECTS, SERVICES, FEATURES } from '../utils/constants';

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Mata Pelajaran */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Mata Pelajaran</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Kami menyediakan bimbingan untuk tiga mata pelajaran eksakta utama</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {SUBJECTS.map((subject) => (
              <div key={subject.id} className={`bg-gradient-to-br ${subject.color} text-white p-8 rounded-2xl shadow-lg text-center hover:scale-105 transition-transform duration-300`}>
                <span className="text-4xl mb-3 block">{subject.icon}</span>
                <h3 className="text-xl font-bold">{subject.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Layanan */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Layanan Kami</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Pilih metode belajar yang paling sesuai dengan kebutuhan Anda</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {SERVICES.map((service) => (
              <div key={service.id} className={`bg-white rounded-2xl shadow-lg p-6 border-t-4 border-${service.color}-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
                <h3 className="text-xl font-bold text-center mb-1">{service.title}</h3>
                <p className="text-sm text-gray-500 text-center mb-3">{service.description}</p>
                <p className="text-2xl font-bold text-center text-blue-600 mb-6">{service.price}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f, j) => (
                    <li key={j} className="flex items-center text-sm text-gray-600">
                      <span className="text-green-500 mr-2 flex-shrink-0">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className={`block text-center bg-${service.color}-600 hover:bg-${service.color}-700 text-white py-2.5 rounded-lg font-medium transition`}>
                  Pilih Paket
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Mengapa Memilih Kami?</h2>
            <p className="text-gray-500">Keunggulan yang membuat Ruang Kelas berbeda</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {FEATURES.map((feature, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow text-center sm:text-left">
                <span className="text-3xl block mb-3">{feature.icon}</span>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Testimoni Siswa</h2>
            <p className="text-gray-500">Apa kata mereka yang sudah belajar di Ruang Kelas?</p>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Siap Mulai Belajar?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-md mx-auto">Daftar sekarang dan dapatkan pengalaman belajar yang menyenangkan!</p>
          <Link to="/register" className="inline-block bg-white text-blue-600 px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-lg">
            Daftar Sekarang 🚀
          </Link>
        </div>
      </section>
    </div>
  );
}