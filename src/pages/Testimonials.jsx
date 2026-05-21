import TestimonialsComponent from '../components/Testimonials';
import { Link } from 'react-router-dom';

export default function Testimonials() {
  return (
    <div className="py-20 mt-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Testimoni Siswa</h1>
          <p className="text-lg text-gray-500">Cerita sukses siswa yang telah belajar di Ruang Kelas</p>
        </div>
        <TestimonialsComponent />
        <div className="mt-12 text-center">
          <Link to="/register" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105">
            Daftar Sekarang 🚀
          </Link>
        </div>
      </div>
    </div>
  );
}