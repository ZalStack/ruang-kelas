import { useState } from 'react';
import Testimoni1 from '../assets/videos/testimoni1.mp4'
import Testimoni2 from '../assets/videos/testimoni2.mp4'
import Testimoni3 from '../assets/videos/testimoni3.mp4'
import Photo1 from '../assets/images/photo1.jpg'
import Photo2 from '../assets/images/photo2.jpg'
import Photo3 from '../assets/images/photo3.jpg'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Altaf - Universitas Pajajaran",
      comment: "Sejak saya belajar di Go-Mat, saya diterima di universitas pajajaran melalui jalur SNBP. Kak Agus mengajarnya sabar dan mudah dimengerti.",
      rating: 5,
      photo: Photo1,
      video: Testimoni2
    },
    {
      name: "Raisa - Universitas Indonesia",
      comment: "Metode belajarnya seru banget, nggak bikin ngantuk. Soal-soal latihannya juga mirip sama yang keluar di ujian sekolah.",
      rating: 5,
      photo: Photo2,
      video: Testimoni3
    },
    {
      name: "Ikhsan - Institut Teknologi Bandung",
      comment: "Untuk belajar sama kak agus tidak membosankan sama sekali, dan untuk materi yang di ajarkan singkat dan jelas, pokoknya mantapp",
      rating: 5,
      photo: Photo3,
      video: Testimoni1
    }
  ];

  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <div className="px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
            <div className="flex items-center mb-4">
              <img
                src={testimonial.photo}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover mr-4"
              />
              <div>
                <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 mb-4">"{testimonial.comment}"</p>
            <button
              onClick={() => setSelectedVideo(testimonial.video)}
              className="w-full text-center bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
            >
              Lihat Video Testimoni
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-3xl">
            <div className="relative pt-[56.25%]"> {/* 16:9 aspect ratio container */}
              <video 
                src={selectedVideo} 
                controls 
                autoPlay 
                className="absolute top-0 left-0 w-full h-full rounded-lg"
              />
            </div>
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-3 -right-3 text-white bg-red-500 hover:bg-red-600 rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition"
              title="Tutup"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
