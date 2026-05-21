import { Link } from 'react-router-dom';
import { SERVICES, ONLINE_SESSIONS, ONLINE_DAYS, CONTACT } from '../utils/constants';

export default function Location() {
  return (
    <div className="py-20 mt-10 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Tempat & Metode Belajar</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Pilih metode belajar yang paling nyaman dan sesuai dengan kebutuhan Anda
          </p>
        </div>

        {/* Bimbingan Online */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-t-4 border-blue-500">
          <div className="text-center mb-6">
            <span className="text-4xl">💻</span>
            <h2 className="text-2xl font-bold text-gray-900 mt-3">Bimbingan Online</h2>
            <p className="text-gray-500 mt-1">Via Google Classroom & Zoom Meeting</p>
            <p className="text-xl font-bold text-blue-600 mt-2">Rp 300.000 / 12 Pertemuan</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 rounded-xl p-5">
              <h4 className="font-semibold text-blue-700 mb-3 flex items-center gap-2">
                <span>📅</span> Jadwal Sesi
              </h4>
              <div className="space-y-2">
                {ONLINE_SESSIONS.map((session) => (
                  <div key={session.id} className="flex items-center gap-2 text-sm text-blue-600">
                    <span>{session.icon}</span>
                    <span>{session.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-5">
              <h4 className="font-semibold text-blue-700 mb-3 flex items-center gap-2">
                <span>📆</span> Hari Belajar
              </h4>
              <div className="flex flex-wrap gap-2">
                {ONLINE_DAYS.map((day) => (
                  <span key={day} className="bg-white text-blue-600 px-3 py-1 rounded-lg text-sm font-medium shadow-sm">
                    {day}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Link to="/register" className="block text-center bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
            Daftar Bimbingan Online
          </Link>
        </div>

        {/* Les Private */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Online */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-purple-500">
            <div className="text-center mb-6">
              <span className="text-4xl">🎥</span>
              <h2 className="text-2xl font-bold text-gray-900 mt-3">Les Private Online</h2>
              <p className="text-gray-500 mt-1">1-on-1 via Zoom/Google Meet</p>
              <p className="text-xl font-bold text-purple-600 mt-2">Rp 150.000 / Sesi</p>
            </div>
            <ul className="space-y-2 mb-6 text-sm text-gray-600">
              <li className="flex items-center gap-2"><span className="text-purple-500">✓</span> Jadwal fleksibel</li>
              <li className="flex items-center gap-2"><span className="text-purple-500">✓</span> 1 murid 1 pengajar</li>
              <li className="flex items-center gap-2"><span className="text-purple-500">✓</span> Semua mata pelajaran</li>
            </ul>
            <Link to="/register" className="block text-center bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition">
              Daftar Les Online
            </Link>
          </div>

          {/* Offline */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-500">
            <div className="text-center mb-6">
              <span className="text-4xl">🏠</span>
              <h2 className="text-2xl font-bold text-gray-900 mt-3">Les Private Offline</h2>
              <p className="text-gray-500 mt-1">Pengajar datang ke rumah</p>
              <p className="text-xl font-bold text-green-600 mt-2">Rp 150.000 / Sesi</p>
            </div>
            <ul className="space-y-2 mb-6 text-sm text-gray-600">
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Tatap muka langsung</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Area Bojonggede & sekitar</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Jadwal fleksibel</li>
            </ul>
            <Link to="/register" className="block text-center bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition">
              Daftar Les Offline
            </Link>
          </div>
        </div>

        {/* Lokasi */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-700 mb-2">
            <span>📍</span>
            <span className="font-semibold">Lokasi Kami</span>
          </div>
          <p className="text-gray-500 text-sm">{CONTACT.address}</p>
        </div>
      </div>
    </div>
  );
}