import TestimonialsComponent from '../components/Testimonials';
import { Link } from 'react-router-dom';

export default function Testimonials() {
  return (
    <div className="py-16 mt-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4">Testimoni Siswa</h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Testimoni Siswa yang pernah kak agus bimbing sebelumnya !
        </p>
        
        <TestimonialsComponent />
        
        <div className="mt-12 text-center">
          <Link 
            to="/register" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold inline-block"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </div>
  );
}