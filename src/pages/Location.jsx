import PembelajaranOnline from "../assets/images/pembelajaran-online.jpg";
import { Link } from "react-router-dom";

export default function Location() {
  return (
    <div className="py-16 mt-10 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-center mt-10">
            Tempat Belajar Go-Mat
          </h1>
          <p className=" mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
            Pilih metode pembelajaran yang paling sesuai dengan kebutuhan Anda
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Offline Section */}
          <div className="group transform transition-all duration-300 hover:-translate-y-2">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden h-full border border-gray-100 hover:border-blue-100 hover:shadow-lg transition-all">
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8 text-blue-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Offline (Tatap Muka)
                  </h2>
                </div>

                <div className="mb-8 rounded-xl overflow-hidden shadow-md h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3964.190696667001!2d106.78404257499268!3d-6.497525293494621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMjknNTEuMSJTIDEwNsKwNDcnMTEuOCJF!5e0!3m2!1sid!2sid!4v1744430438926!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    className="rounded-lg"
                  ></iframe>
                </div>

                {/* Rest of offline section remains the same */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center text-gray-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-blue-500"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Lokasi:
                  </h3>
                  <p className="text-gray-600 pl-7">
                    Perumahan Bukit Waringin Blok I No. 27, Bojonggede,
                    Kabupaten Bogor
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center text-gray-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-blue-500"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Fasilitas:
                  </h3>
                  <ul className="space-y-3 pl-7">
                    {[
                      "Ruang belajar yang nyaman",
                      "Whiteboard dan alat tulis lengkap",
                      "Interaksi langsung dengan pengajar",
                      "Area parkir yang aman dan luas",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start text-gray-600"
                      >
                        <svg
                          className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-5 rounded-lg border border-blue-100">
                  <h4 className="font-semibold mb-3 flex items-center text-blue-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                    Keunggulan Belajar Offline:
                  </h4>
                  <ul className="space-y-2 pl-7">
                    {[
                      "Interaksi secara langsung kepada pengajar",
                      "Suasana belajar yang lebih fokus dan kondusif",
                      "Praktik langsung dengan bimbingan tutor",
                      "Jaringan pertemanan dengan sesama peserta",
                      "Feedback instan dan langsung",
                      "Disiplin waktu yang lebih terstruktur",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="text-blue-600 flex items-start"
                      >
                        <span className="bg-blue-100 rounded-full p-1 mr-2">
                          <svg
                            className="h-3 w-3 text-blue-600"
                            fill="currentColor"
                            viewBox="0 0 8 8"
                          >
                            <circle cx="4" cy="4" r="3" />
                          </svg>
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 px-8 py-4 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Tersedia setiap hari
                  </span>
                  <Link
                    to="/register"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    Daftar Sekarang
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Online Section */}
          <div className="group transform transition-all duration-300 hover:-translate-y-2">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden h-full border border-gray-100 hover:border-blue-100 hover:shadow-lg transition-all">
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-cyan-100 p-3 rounded-lg mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8 text-cyan-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Online (Daring)
                  </h2>
                </div>

                <div className="mb-8 rounded-xl overflow-hidden shadow-md h-64">
                  <img
                    src={PembelajaranOnline}
                    alt="Online Learning"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>

                {/* Rest of online section remains the same */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center text-gray-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-cyan-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Platform:
                  </h3>
                  <p className="text-gray-600 pl-7">
                    Google Meet untuk pembelajaran interaktif dengan fitur
                    lengkap
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center text-gray-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-cyan-500"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Persyaratan:
                  </h3>
                  <ul className="space-y-3 pl-7">
                    {[
                      "Koneksi internet stabil (min. 5Mbps)",
                      "Laptop/Handphone untuk media pembelajaran",
                      "Aplikasi Google Meet (gratis)",
                      "Lingkungan belajar yang kondusif",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start text-gray-600"
                      >
                        <svg
                          className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-5 rounded-lg border border-blue-100">
                  <h4 className="font-semibold mb-3 flex items-center text-blue-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                    Keunggulan Belajar Online:
                  </h4>
                  <ul className="space-y-2 pl-7">
                    {[
                      "Fleksibel - belajar dari mana saja",
                      "Menghemat waktu dan biaya transportasi",
                      "Rekaman sesi belajar tersedia",
                      "Materi digital yang mudah diakses",
                      "Jadwal yang lebih fleksibel",
                      "Interaksi langsung via chat/voice",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="text-blue-600 flex items-start"
                      >
                        <span className="bg-blue-100 rounded-full p-1 mr-2">
                          <svg
                            className="h-3 w-3 text-blue-600"
                            fill="currentColor"
                            viewBox="0 0 8 8"
                          >
                            <circle cx="4" cy="4" r="3" />
                          </svg>
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 px-8 py-4 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Tersedia setiap hari
                  </span>
                  <Link
                    to="/register"
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:opacity-90 transition-opacity flex items-center"
                  >
                    Mulai Kelas Online
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
