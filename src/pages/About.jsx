import ProfilePengajar from '../assets/images/teacher-profile.jpg'

export default function About() {
    return (
      <div className="py-16 mt-10">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-12">Profil Pengajar</h1>
          
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3">
              <img 
                src={ProfilePengajar}
                alt="Kak Agus" 
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
            
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Tentang Kak Agus</h2>
              <p className="text-lg text-gray-600 mb-6">
                Pengajar profesional dengan pengalaman lebih dari 25 tahun dalam bidang pendidikan matematika. 
                Kak Agus memiliki passion untuk membuat matematika menjadi pelajaran yang menyenangkan dan mudah dipahami.
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Pengalaman Mengajar</h3>
                  <ul className="list-disc pl-5 text-gray-600">
                    <li>Pengalaman Mengajar Lebih dari 25 Tahun</li>
                    <li>Pengalaman Mengajar di Bimbel Nurul Fikri</li>
                    <li>Pengalaman Mengajar di Bimbel SSC</li>
                    <li>Pengalaman Mengajar di Ganesha</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2">Metode Mengajar</h3>
                  <p className="text-gray-600">
                    Kak Agus menggunakan pendekatan 30% teori dan 70% latihan soal dengan metode interaktif 
                    yang membuat siswa tidak mudah bosan. Beliau juga fokus pada pemahaman konsep dasar 
                    sebelum melangkah ke materi yang lebih kompleks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }