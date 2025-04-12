import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import { AcademicCapIcon, ChartBarIcon, ClockIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export default function Home () {
    const features =[
        {
            icon: <AcademicCapIcon className="h-8 w-8 text-blue-500" />,
            title: "Pengajar Berpengalaman",
            description: "Dibimbing oleh Kak Agus yang berpengalaman dalam mengajar matematika."
        },
        {
            icon: <ChartBarIcon className="h-8 w-8 text-blue-500" />,
            title: "8 Level Penguasaan",
            description: "Sistem pembelajaran terstruktur dengan 8 level penguasaan."
        },
        {
            icon: <ClockIcon className="h-8 w-8 text-blue-500" />,
            title: "Fleksibel",
            description: "Jadwal belajar yang fleksibel baik online maupun offline."
        },
        {
            icon: <CurrencyDollarIcon className="h-8 w-8 text-blue-500" />,
            title: "Harga Terjangkau",
            description: "Biaya mulai dari Rp200.000 per minggu atau Rp350.000 per bulan."
        }
    ]

    return (
        <div>
            <Hero />

            <section className='py-16 bg-gray-50'>
                <div className='container mx-auto px-4'>
                    <h2 className='text-3xl font-bold text-center mb-12'>Mengapa Memilih Go-Mat</h2>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                        {features.map((feature, index) => (
                            <div key={index} className='bg-white p-6 rounded-lg shadow-md text-center'>
                                <div className='flex justify-center mb-4'>
                                    {feature.icon}
                                </div>
                                <h3 className='text-xl font-semibold mb-2'>{feature.title}</h3>
                                <p className='text-gray-600'>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className='py-16'>
                <div className='container mx-auto px-4'>
                    <h2 className='text-3xl font-bold text-center mb-12'>Apa Kata Mereka ?</h2>
                    <Testimonials />
                </div>
            </section>

            <section className='py-16 bg-blue-500 text-white'>
                <div className='container mx-auto px-4 text-center'>
                    <h2 className='text-3xl font-bold mb-6'>Siap jadi Jago Matematika ?</h2>
                    <p className='text-xl mb-8'>Daftar Sekarang dan dapatkan pengalaman belajar yang menyenangkan!</p>
                    <a 
                        href="/register"
                        className='bg-white text-blue-500 px-6 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 inline-block'
                    >
                        Daftar Sekarang
                    </a>
                </div>
            </section>
        </div>
    )
}