import { CheckCircleIcon, LightBulbIcon, AcademicCapIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export default function System() {
    const features = [
        {
        icon: <LightBulbIcon className="h-8 w-8 text-blue-500" />,
        title: "30% Teori dan 70% Latihan Soal",
        description: "Fokus pada penerapan konsep melalui latihan soal yang intensif"
        },
        {
        icon: <CheckCircleIcon className="h-8 w-8 text-blue-500" />,
        title: "Latihan Soal Setiap sesi",
        description: "Setiap sesi nya di adakan latihan soal yang bervariasi"
        },
        {
        icon: <AcademicCapIcon className="h-8 w-8 text-blue-500" />,
        title: "Interaktif dan Menyenangkan",
        description: "Metode belajar yang membuat siswa aktif dan tidak mudah bosan"
        },
        {
        icon: <ChartBarIcon className="h-8 w-8 text-blue-500" />,
        title: "Laporan Perkembangan Bulanan",
        description: "Orang tua mendapatkan laporan perkembangan belajar siswa setiap bulan"
        }
    ];

    return (
        <div className="py-16 mt-10">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center mb-4">Sistem Belajar Go-Mat</h1>
                <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
                    Sistem belajar yang asyik dan menyenangkan dengan pendekatan praktis untuk menguasai matematika dengan mudah.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start">
                            <div className="mr-4 mt-1">
                                {feature.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="bg-blue-50 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold mb-4">Keunggulan Sistem Belajar di Go-Mat</h2>
                    <ul className="list-disc pl-5 space-y-2 text-gray-700">
                        <li>Belajar dibuat interaktif dan menyenangkan</li>
                        <li>Membantu penyelesaian PR dan ujian sekolah</li>
                        <li>Laporan perkembangan belajar setiap bulan ke Orang Tua Siswa</li>
                        <li>Fleksibel antara online (Google Meet), offline</li>
                        <li>Pengajar berpengalaman lebih dari 25 tahun</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}