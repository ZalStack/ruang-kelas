import { BeakerIcon, CalculatorIcon, LightBulbIcon, CheckCircleIcon, ChartBarIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

export default function System() {
    const features = [
        { icon: <LightBulbIcon className="h-8 w-8 text-yellow-500" />, title: "30% Teori, 70% Latihan", desc: "Fokus pada penerapan konsep melalui latihan soal intensif." },
        { icon: <CheckCircleIcon className="h-8 w-8 text-green-500" />, title: "Latihan Setiap Sesi", desc: "Soal bervariasi di setiap pertemuan." },
        { icon: <CalculatorIcon className="h-8 w-8 text-blue-500" />, title: "3 Mata Pelajaran", desc: "Matematika, Fisika, dan Kimia dalam satu tempat." },
        { icon: <ChartBarIcon className="h-8 w-8 text-purple-500" />, title: "Laporan Bulanan", desc: "Orang tua dapat memantau perkembangan belajar." },
        { icon: <GlobeAltIcon className="h-8 w-8 text-cyan-500" />, title: "Online & Offline", desc: "Fleksibel pilih metode belajar." },
        { icon: <BeakerIcon className="h-8 w-8 text-red-500" />, title: "Praktik & Eksperimen", desc: "Fisika dan Kimia dengan simulasi interaktif." },
    ];

    return (
        <div className="py-16 mt-10">
            <div className="container mx-auto px-4 max-w-5xl">
                <h1 className="text-4xl font-bold text-center mb-4">Sistem Belajar</h1>
                <p className="text-xl text-center text-gray-600 mb-12">
                    Metode belajar asyik dan menyenangkan untuk kuasai Matematika, Fisika, dan Kimia.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {features.map((f, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4 hover:shadow-lg transition-shadow">
                            <div className="flex-shrink-0 mt-1">{f.icon}</div>
                            <div>
                                <h3 className="font-semibold mb-1">{f.title}</h3>
                                <p className="text-gray-500 text-sm">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl">
                    <h2 className="text-2xl font-bold mb-4 text-center">Keunggulan Ruang Kelas</h2>
                    <ul className="space-y-3 text-gray-700 max-w-2xl mx-auto">
                        <li className="flex items-start"><span className="text-blue-500 mr-2">✓</span> Belajar interaktif dan menyenangkan</li>
                        <li className="flex items-start"><span className="text-blue-500 mr-2">✓</span> Membantu PR dan persiapan ujian sekolah</li>
                        <li className="flex items-start"><span className="text-blue-500 mr-2">✓</span> Laporan perkembangan bulanan ke orang tua</li>
                        <li className="flex items-start"><span className="text-blue-500 mr-2">✓</span> Fleksibel online (Google Meet/Zoom) & offline</li>
                        <li className="flex items-start"><span className="text-blue-500 mr-2">✓</span> Pengajar berpengalaman 25+ tahun</li>
                        <li className="flex items-start"><span className="text-blue-500 mr-2">✓</span> Mencakup Matematika, Fisika, dan Kimia</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}