export const APP_NAME = 'Ruang Kelas';
export const APP_DESC = 'Bimbingan belajar Matematika, Fisika, dan Kimia untuk SD, SMP, dan SMA';

export const SUBJECTS = [
  { id: 'matematika', name: 'Matematika', icon: '📐', color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-50', textColor: 'text-blue-600', borderColor: 'border-blue-500' },
  { id: 'fisika', name: 'Fisika', icon: '⚡', color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-50', textColor: 'text-purple-600', borderColor: 'border-purple-500' },
  { id: 'kimia', name: 'Kimia', icon: '🧪', color: 'from-green-500 to-green-600', bgColor: 'bg-green-50', textColor: 'text-green-600', borderColor: 'border-green-500' },
];

export const SERVICES = [
  {
    id: 'bimbel_online',
    title: 'Bimbingan Online',
    description: 'Belajar kelompok via Zoom & Google Classroom',
    price: 'Rp 300.000 / 12 Pertemuan',
    features: ['Google Classroom & Zoom Meeting', 'Jadwal tetap 3x seminggu', 'Maksimal 10 siswa per kelas', 'Matematika, Fisika, Kimia'],
    color: 'blue',
  },
  {
    id: 'les_private_online',
    title: 'Les Private Online',
    description: 'Bimbingan 1-on-1 via Zoom/Google Meet',
    price: 'Rp 150.000 / Sesi',
    features: ['Fleksibel via Zoom/Google Meet', 'Jadwal bebas sesuai kesepakatan', '1 murid 1 pengajar', 'Semua mata pelajaran'],
    color: 'purple',
  },
  {
    id: 'les_private_offline',
    title: 'Les Private Offline',
    description: 'Pengajar datang langsung ke rumah Anda',
    price: 'Rp 150.000 / Sesi',
    features: ['Tatap muka langsung di rumah', 'Jadwal fleksibel', 'Fokus personal', 'Area Bojonggede & sekitarnya'],
    color: 'green',
  },
];

export const LEVELS = [
  { title: 'Level Dasar 1', subjects: ['Matematika'], duration: '4 Bulan', target: 'SD Kelas 1-3', desc: 'Membilang, penjumlahan, pengurangan, bentuk bangun, pengukuran, diagram, bilangan cacah, perkalian dan pembagian dasar.' },
  { title: 'Level Dasar 2', subjects: ['Matematika'], duration: '4 Bulan', target: 'SD Kelas 3-4', desc: 'Operasi hitung lengkap, garis bilangan, pecahan dasar, geometri sederhana, bangun ruang, pengukuran, bilangan bulat dan romawi.' },
  { title: 'Level Dasar 3', subjects: ['Matematika', 'Fisika'], duration: '4 Bulan', target: 'SD Kelas 4-6', desc: 'Pecahan lanjutan, persentase, desimal, pangkat dan akar, geometri dua dimensi, kecepatan, jarak, sudut, waktu, luas bangun datar.' },
  { title: 'Level Lanjut 1', subjects: ['Matematika', 'Fisika'], duration: '4 Bulan', target: 'SMP Kelas 7', desc: 'Bilangan pecahan, aljabar dasar, persamaan linear, perbandingan, himpunan, garis dan sudut, segitiga dan segi empat.' },
  { title: 'Level Lanjut 2', subjects: ['Matematika', 'Fisika', 'Kimia'], duration: '4 Bulan', target: 'SMP Kelas 8', desc: 'Persamaan garis lurus, SPLDV, Teorema Pythagoras, lingkaran, bangun ruang, statistika, peluang, pengenalan kimia dasar.' },
  { title: 'Level Atas 1', subjects: ['Matematika', 'Fisika', 'Kimia'], duration: '4 Bulan', target: 'SMP 9 - SMA 10', desc: 'Persamaan kuadrat, fungsi kuadrat, trigonometri dasar, logaritma, kinematika gerak, stoikiometri kimia.' },
  { title: 'Level Atas 2', subjects: ['Matematika', 'Fisika', 'Kimia'], duration: '4 Bulan', target: 'SMA Kelas 11', desc: 'Limit fungsi, integral, program linear, matrix, termodinamika, larutan dan konsentrasi.' },
  { title: 'Level Atas 3', subjects: ['Matematika', 'Fisika', 'Kimia'], duration: '4 Bulan', target: 'SMA Kelas 12', desc: 'Geometri bidang ruang, statistik inferensial, vektor, listrik magnet, reaksi redoks, persiapan masuk PTN.' },
];

export const ONLINE_SESSIONS = [
  { id: 'pagi', label: 'Pagi (08:00-10:30)', icon: '🌅' },
  { id: 'siang', label: 'Siang (13:00-14:30)', icon: '☀️' },
  { id: 'sore', label: 'Sore (16:00-17:30)', icon: '🌤️' },
  { id: 'malam', label: 'Malam (19:00-20:30)', icon: '🌙' },
];

export const ONLINE_DAYS = ['Senin', 'Selasa', 'Kamis', 'Jumat'];

export const FEATURES = [
  { icon: '👨‍🏫', title: 'Pengajar Berpengalaman', desc: 'Lebih dari 25 tahun pengalaman mengajar.' },
  { icon: '📚', title: '3 Mata Pelajaran', desc: 'Matematika, Fisika, dan Kimia dalam satu tempat.' },
  { icon: '🕐', title: 'Jadwal Fleksibel', desc: 'Pilih jadwal yang sesuai dengan kesibukan Anda.' },
  { icon: '💰', title: 'Harga Terjangkau', desc: 'Mulai dari Rp 150.000 per sesi.' },
  { icon: '💻', title: 'Online & Offline', desc: 'Belajar dari mana saja atau tatap muka langsung.' },
  { icon: '📊', title: 'Laporan Berkala', desc: 'Pantau perkembangan belajar secara rutin.' },
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://instagram.com/', icon: 'instagram', color: 'from-purple-500 to-pink-500' },
  { name: 'Facebook', url: 'https://facebook.com/', icon: 'facebook', color: 'bg-blue-600' },
  { name: 'TikTok', url: 'https://tiktok.com/', icon: 'tiktok', color: 'bg-black' },
  { name: 'YouTube', url: 'https://youtube.com/', icon: 'youtube', color: 'bg-red-600' },
];

export const CONTACT = {
  phone: '+62 812-8488-8239',
  email: 'ruangkelas@gmail.com',
  address: 'Perum. Bukit Waringin Blok I No. 27, Bojonggede, Kabupaten Bogor',
  hours: 'Senin - Sabtu: 08:00 - 20:30',
};