import LevelCard from '../components/LevelCard';

export default function Levels() {
    const levels = [
        {
        title: "Level Dasar 1",
        description: "Pengenalan konsep dasar matematika untuk pemula\nMembilang hingga 10\nPenjumlahan dan pengurangan hingga 10\nMengenal bentuk bangun\nMengukur panjang benda\nMengenal diagram\nBilangan cacah\nPengukuran\nPerkalian dan pembagian\nBangun ruang",
        duration: "4 bulan",
        target: "SD Kelas 1-3"
        },
        {
        title: "Level Dasar 2",
        description: "Penguatan konsep dasar dan pengenalan operasi matematika\nOperasi hitung (penjumlahan, pengurangan, perkalian, dan pembagian)\nGaris bilangan\nPecahan\nGeometri\nPerhitungan bangun ruang\nPerhitungan pengukuran\nPerhitungan bilangan pecahan, bilangan bulat, dan bilangan romawi\nRumus bangun datar dan bangun ruang",
        duration: "4 bulan",
        target: "SD Kelas 3-4"
        },
        {
        title: "Level Dasar 3",
        description: "Pemahaman operasi matematika dasar dan penerapannya\nPenjumlahan dan pengurangan pecahan\nPerkalian dan pembagian pecahan\nPersentase\nPenjumlahan dan pengurangan desimal\nPerkalian dan pembagian desimal\nPangkat dan akar pangkat\nPengukuran\nGeometri dua dimensi\nPerhitungan kecepatan, jarak, sudut, dan waktu\nPerhitungan luas bangun datar",
        duration: "4 bulan",
        target: "SD Kelas 4-6"
        },
        {
        title: "Level Lanjut 1",
        description: "Pengenalan aljabar dasar dan geometri sederhana\nBilangan pecahan\nOperasi hitung bentuk aljabar\nPersamaan dan pertidaksamaan linear\nPerbandingan dan aritmetika sosial\nHimpunan\nGaris dan sudut\nSegitiga dan segi empat\nFaktorisasi aljabar\nFungsi",
        duration: "4 bulan",
        target: "SMP Kelas 7"
        },
        {
        title: "Level Lanjut 2",
        description: "Pemahaman aljabar dan geometri tingkat menengah\nPersamaan garis lurus\nSistem persamaan linear dua variabel\nTeorema Pythagoras dan garis-garis segitiga\nLingkaran\nGaris singgung lingkaran\nBangun ruang sisi datar\nKesebangunan dan kekongruenan\nBangun ruang sisi lengkung\nStatistika\nPeluang\nBilangan berpangkat dan bentuk akar\nBarisan dan deret bilangan",
        duration: "4 bulan",
        target: "SMP Kelas 8"
        },
        {
        title: "Level Atas 1",
        description: "Persiapan materi matematika SMA dan pemecahan masalah\nPertidaksamaan Linear\nSistem Persamaan Linear\nPersamaan Garis Lurus\nPersamaan Kuadrad\nFungsi Kuadrad\nTrigonometri\nRelasi dan Fungsi\nFungsi komposisi dan fungsi invers\nExponen\nLogaritma",
        duration: "4 bulan",
        target: "SMP Kelas 9 - SMA Kelas 10"
        },
        {
        title: "Level Atas 2",
        description: "Matematika SMA tingkat menengah dan persiapan ujian\nLogika Matematika\nInduksi Matematika\nPertidaksamaan Linear dua Variable\nProgram Linear\nMatrix Dasar & Operasi Matrix\nBarisan dan Deret\nLimit Fungsi Aljabar\nIntegral Tak Tentu & Trigonometri\nIntegral Subtitusi & Integral Parsial\nGrafik Fungsi Trigonometri\nPersamaan Trigonometri\nJumlah dan selisih sinus dan cosinus\nIrisan Kerucut\nSuku Banyak\nPersamaan Lingkaran\nIrisan Dua Lingkaran\nIntegral Tentu dan penggunaan integral\nTransformasi Geometri",
        duration: "4 bulan",
        target: "SMA Kelas 11"
        },
        {
        title: "Level Atas 3",
        description: "Matematika SMA tingkat lanjut dan persiapan masuk PTN\nGeometri Bidang Datar\nGeometri Bidang Ruang\nMean, Median, Modus\nKuartil, Desil, Simpangan Baku, Varian dsb\nKaidah Pencacahan, Peluang, Permutasi, dan kombinasi\nLimit Fungsi Trigonometri\nTurunan Fungsi Trigonometri\nStatistik Inferensial\nVektor\nBunga Tunggal/Majemuk & Anuitas",
        duration: "4 bulan",
        target: "SMA Kelas 12"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-center mt-10">Level Belajar Go-Mat</h1>
                    <p className="mt-5 max-w-3xl mx-auto text-xl text-gray-500">
                        Go-Mat memiliki 8 level penguasaan yang dirancang untuk memandu siswa dari dasar hingga mahir dalam matematika.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {levels.map((level, index) => (
                        <LevelCard 
                            key={index}
                            title={level.title}
                            description={level.description}
                            duration={level.duration}
                            target={level.target}
                            index={index + 1}
                        />
                    ))}
                </div>

                <div className="mt-16 bg-white rounded-xl shadow-lg p-8 text-center border border-gray-100">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            Sistem Kenaikan Level
                        </h3>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            Setiap kenaikan level diadakan setiap 4 bulan sekali melalui ujian kenaikan level yang komprehensif.
                        </p>
                </div>
            </div>
        </div>
    );
}