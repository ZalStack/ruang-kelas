import LevelCard from '../components/LevelCard';

export default function Levels() {
    const levels = [
        {
        title: "Level Dasar 1",
        subjects: ["Matematika"],
        description: "Membilang hingga 10\nPenjumlahan dan pengurangan\nMengenal bentuk bangun\nMengukur panjang benda\nMengenal diagram\nBilangan cacah\nPerkalian dan pembagian dasar",
        duration: "4 bulan",
        target: "SD Kelas 1-3"
        },
        {
        title: "Level Dasar 2",
        subjects: ["Matematika"],
        description: "Operasi hitung lengkap\nGaris bilangan\nPecahan dasar\nGeometri sederhana\nBangun ruang\nPengukuran\nBilangan bulat dan romawi",
        duration: "4 bulan",
        target: "SD Kelas 3-4"
        },
        {
        title: "Level Dasar 3",
        subjects: ["Matematika", "Fisika"],
        description: "Pecahan lanjutan\nPersentase\nDesimal\nPangkat dan akar\nGeometri dua dimensi\nKecepatan, jarak, sudut, waktu\nLuas bangun datar",
        duration: "4 bulan",
        target: "SD Kelas 4-6"
        },
        {
        title: "Level Lanjut 1",
        subjects: ["Matematika", "Fisika"],
        description: "Bilangan pecahan\nAljabar dasar\nPersamaan linear\nPerbandingan\nHimpunan\nGaris dan sudut\nSegitiga dan segi empat",
        duration: "4 bulan",
        target: "SMP Kelas 7"
        },
        {
        title: "Level Lanjut 2",
        subjects: ["Matematika", "Fisika", "Kimia"],
        description: "Persamaan garis lurus\nSPLDV\nTeorema Pythagoras\nLingkaran\nBangun ruang\nStatistika\nPeluang\nPengenalan Kimia dasar",
        duration: "4 bulan",
        target: "SMP Kelas 8"
        },
        {
        title: "Level Atas 1",
        subjects: ["Matematika", "Fisika", "Kimia"],
        description: "Persamaan kuadrat\nFungsi kuadrat\nTrigonometri dasar\nLogaritma\nKinematika gerak\nStoikiometri kimia",
        duration: "4 bulan",
        target: "SMP 9 - SMA 10"
        },
        {
        title: "Level Atas 2",
        subjects: ["Matematika", "Fisika", "Kimia"],
        description: "Limit fungsi\nIntegral\nProgram linear\nMatrix\nTermodinamika\nLarutan dan konsentrasi",
        duration: "4 bulan",
        target: "SMA Kelas 11"
        },
        {
        title: "Level Atas 3",
        subjects: ["Matematika", "Fisika", "Kimia"],
        description: "Geometri bidang ruang\nStatistik inferensial\nVektor\nListrik magnet\nReaksi redoks\nPersiapan masuk PTN",
        duration: "4 bulan",
        target: "SMA Kelas 12"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold mt-10">Program Belajar</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-500">
                        8 level penguasaan untuk Matematika, Fisika, dan Kimia dari SD hingga SMA.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {levels.map((level, index) => (
                        <LevelCard 
                            key={index}
                            title={level.title}
                            subjects={level.subjects}
                            description={level.description}
                            duration={level.duration}
                            target={level.target}
                            index={index + 1}
                        />
                    ))}
                </div>

                <div className="mt-16 bg-white rounded-xl shadow-lg p-8 text-center">
                    <h3 className="text-2xl font-bold mb-4">Sistem Kenaikan Level</h3>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Ujian kenaikan level setiap 4 bulan. Siswa yang lulus akan naik ke level berikutnya.
                    </p>
                </div>
            </div>
        </div>
    );
}