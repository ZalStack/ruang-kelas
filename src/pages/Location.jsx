import { Link } from 'react-router-dom';
import { 
  MapPinIcon, 
  GlobeAltIcon, 
  HomeIcon, 
  VideoCameraIcon,
  ClockIcon,
  CurrencyDollarIcon,
  CheckBadgeIcon
} from '@heroicons/react/24/outline';

export default function Location() {
  return (
    <div className="py-16 mt-10 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold">Tempat Belajar</h1>
          <p className="mt-4 text-lg text-gray-600">Pilih metode belajar yang nyaman untuk Anda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Offline */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-6">
              <div className="bg-green-100 p-4 rounded-full">
                <HomeIcon className="h-10 w-10 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center mb-2">Les Private Offline</h2>
            <p className="text-center text-gray-500 mb-6">Pengajar datang ke rumah Anda</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-700">
                <MapPinIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm">Bojonggede, Kabupaten Bogor & sekitar</span>
              </div>
              <div className="flex items-center text-gray-700">
                <ClockIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm">Jadwal fleksibel (sesuai kesepakatan)</span>
              </div>
              <div className="flex items-center text-gray-700">
                <CurrencyDollarIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm font-semibold">Rp 150.000 / sesi (90 menit)</span>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg mb-6">
              <h4 className="font-semibold text-green-700 mb-2 flex items-center">
                <CheckBadgeIcon className="h-5 w-5 mr-1" /> Keunggulan
              </h4>
              <ul className="space-y-1 text-sm text-green-600">
                <li>• Tatap muka langsung</li>
                <li>• Fokus 1-on-1</li>
                <li>• Waktu fleksibel</li>
                <li>• Semua mata pelajaran</li>
              </ul>
            </div>

            <Link to="/register" className="block text-center bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold">
              Daftar Les Private
            </Link>
          </div>

          {/* Online */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-blue-500 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-6">
              <div className="bg-blue-100 p-4 rounded-full">
                <GlobeAltIcon className="h-10 w-10 text-blue-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center mb-2">Bimbingan Online</h2>
            <p className="text-center text-gray-500 mb-6">Belajar dari mana saja via Zoom & Google Classroom</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-700">
                <VideoCameraIcon className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-sm">Zoom Meeting & Google Classroom</span>
              </div>
              <div className="flex items-center text-gray-700">
                <ClockIcon className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-sm">Senin, Selasa, Kamis, Jumat</span>
              </div>
              <div className="flex items-center text-gray-700">
                <CurrencyDollarIcon className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-sm font-semibold">Rp 300.000 / 12 pertemuan</span>
              </div>
            </div>

            {/* Jadwal */}
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <h4 className="font-semibold text-blue-700 mb-2">Jadwal Sesi</h4>
              <div className="space-y-1 text-sm text-blue-600">
                <p>🌅 Pagi: 08:00-09:30 / 09:00-10:30</p>
                <p>☀️ Siang: 13:00-14:30</p>
                <p>🌤️ Sore: 16:00-17:30</p>
                <p>🌙 Malam: 19:00-20:30</p>
              </div>
            </div>

            <Link to="/register" className="block text-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
              Daftar Bimbingan
            </Link>
          </div>
        </div>

        {/* Les Private Online */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-8 border-t-4 border-purple-500 max-w-md mx-auto hover:shadow-xl transition-shadow">
          <div className="flex justify-center mb-6">
            <div className="bg-purple-100 p-4 rounded-full">
              <VideoCameraIcon className="h-10 w-10 text-purple-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center mb-2">Les Private Online</h2>
          <p className="text-center text-gray-500 mb-6">1-on-1 via Zoom/Google Meet</p>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center text-gray-700">
              <ClockIcon className="h-5 w-5 text-purple-500 mr-3" />
              <span className="text-sm">Jadwal fleksibel</span>
            </div>
            <div className="flex items-center text-gray-700">
              <CurrencyDollarIcon className="h-5 w-5 text-purple-500 mr-3" />
              <span className="text-sm font-semibold">Rp 150.000 / sesi</span>
            </div>
          </div>

          <Link to="/register" className="block text-center bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold">
            Daftar Les Online
          </Link>
        </div>
      </div>
    </div>
  );
}