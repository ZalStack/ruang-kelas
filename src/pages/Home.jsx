import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import { Link } from 'react-router-dom';
import { 
  AcademicCapIcon, 
  BeakerIcon, 
  CalculatorIcon, 
  GlobeAltIcon, 
  HomeIcon,
  UserGroupIcon,
  ClockIcon,
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';

export default function Home() {
    const subjects = [
        { icon: <CalculatorIcon className="h-10 w-10" />, name: 'Matematika', color: 'from-blue-500 to-blue-600' },
        { icon: <BeakerIcon className="h-10 w-10" />, name: 'Fisika', color: 'from-purple-500 to-purple-600' },
        { icon: <AcademicCapIcon className="h-10 w-10" />, name: 'Kimia', color: 'from-green-500 to-green-600' },
    ];

    const services = [
        {
            icon: <UserGroupIcon className="h-10 w-10 text-blue-600" />,
            title: 'Bimbingan Online',
            price: 'Rp 300.000 / 12 Pertemuan',
            features: ['Google Classroom & Zoom', 'Jadwal tetap 3x seminggu', 'Maks. 10 siswa/kelas', 'Matematika, Fisika, Kimia'],
            color: 'border-blue-500'
        },
        {
            icon: <GlobeAltIcon className="h-10 w-10 text-purple-600" />,
            title: 'Les Private Online',
            price: 'Rp 150.000 / Sesi',
            features: ['Via Zoom/Google Meet', 'Jadwal fleksibel', '1-on-1 dengan pengajar', 'Semua mata pelajaran'],
            color: 'border-purple-500'
        },
        {
            icon: <HomeIcon className="h-10 w-10 text-green-600" />,
            title: 'Les Private Offline',
            price: 'Rp 150.000 / Sesi',
            features: ['Pengajar datang ke rumah', 'Jadwal fleksibel', 'Tatap muka langsung', 'Area Bojonggede & sekitar'],
            color: 'border-green-500'
        },
    ];

    const features = [
        { icon: <AcademicCapIcon className="h-8 w-8 text-blue-500" />, title: 'Pengajar Berpengalaman', desc: 'Lebih dari 25 tahun mengajar.' },
        { icon: <ClockIcon className="h-8 w-8 text-blue-500" />, title: 'Jadwal Fleksibel', desc: 'Online & offline sesuai kebutuhan.' },
        { icon: <CalculatorIcon className="h-8 w-8 text-blue-500" />, title: '3 Mata Pelajaran', desc: 'Matematika, Fisika, dan Kimia.' },
        { icon: <CurrencyDollarIcon className="h-8 w-8 text-blue-500" />, title: 'Harga Terjangkau', desc: 'Mulai Rp 150.000 per sesi.' },
    ];

    return (
        <div>
            <Hero />

            {/* Mata Pelajaran */}
            <section className='py-16 bg-white'>
                <div className='container mx-auto px-4'>
                    <h2 className='text-3xl font-bold text-center mb-4'>Mata Pelajaran</h2>
                    <p className='text-gray-600 text-center mb-12 max-w-2xl mx-auto'>Kami menyediakan bimbingan untuk tiga mata pelajaran utama</p>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto'>
                        {subjects.map((subject, i) => (
                            <div key={i} className={`bg-gradient-to-br ${subject.color} text-white p-8 rounded-xl shadow-lg text-center hover:scale-105 transition-transform`}>
                                <div className='flex justify-center mb-3'>{subject.icon}</div>
                                <h3 className='text-xl font-bold'>{subject.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Layanan */}
            <section className='py-16 bg-gray-50'>
                <div className='container mx-auto px-4'>
                    <h2 className='text-3xl font-bold text-center mb-4'>Layanan Kami</h2>
                    <p className='text-gray-600 text-center mb-12'>Pilih metode belajar yang sesuai dengan kebutuhan Anda</p>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto'>
                        {services.map((service, i) => (
                            <div key={i} className={`bg-white rounded-xl shadow-lg p-6 border-t-4 ${service.color} hover:shadow-xl transition-shadow`}>
                                <div className='flex justify-center mb-4'>{service.icon}</div>
                                <h3 className='text-xl font-bold text-center mb-2'>{service.title}</h3>
                                <p className='text-2xl font-bold text-center text-blue-600 mb-4'>{service.price}</p>
                                <ul className='space-y-2 mb-6'>
                                    {service.features.map((f, j) => (
                                        <li key={j} className='flex items-center text-gray-600 text-sm'>
                                            <span className='text-green-500 mr-2'>✓</span> {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link to='/register' className='block text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition'>
                                    Pilih Paket
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Keunggulan */}
            <section className='py-16 bg-white'>
                <div className='container mx-auto px-4'>
                    <h2 className='text-3xl font-bold text-center mb-12'>Mengapa Ruang Kelas?</h2>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto'>
                        {features.map((f, i) => (
                            <div key={i} className='text-center p-6'>
                                <div className='flex justify-center mb-3'>{f.icon}</div>
                                <h3 className='font-semibold mb-2'>{f.title}</h3>
                                <p className='text-gray-500 text-sm'>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimoni */}
            <section className='py-16 bg-gray-50'>
                <div className='container mx-auto px-4'>
                    <h2 className='text-3xl font-bold text-center mb-12'>Testimoni Siswa</h2>
                    <Testimonials />
                </div>
            </section>

            {/* CTA */}
            <section className='py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white'>
                <div className='container mx-auto px-4 text-center'>
                    <h2 className='text-3xl font-bold mb-4'>Siap Belajar?</h2>
                    <p className='text-xl mb-8 opacity-90'>Daftar sekarang dan dapatkan sesi belajar pertama!</p>
                    <Link to='/register' className='bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 inline-block transition'>
                        Daftar Sekarang
                    </Link>
                </div>
            </section>
        </div>
    );
}