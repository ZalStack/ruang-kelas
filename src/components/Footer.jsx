import { Link } from 'react-router-dom';
import { PhoneIcon, EnvelopeIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/outline';

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">Go-Mat</h3>
                        <p className="text-gray-300">Jago Matematika untuk SD, SMP, dan SMA dengan sistem belajar yang asyik dan menyenangkan.</p>
                    </div>
                
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Kontak Kami</h4>
                        <ul className="space-y-2">
                            <li className="flex items-center">
                                <PhoneIcon className="h-5 w-5 mr-2" />
                                <a href="tel:+6281284888239">+62 812-8488-8239</a>
                            </li>
                            <li className="flex items-center">
                                <EnvelopeIcon className="h-5 w-5 mr-2" />
                                <a href="mailto:contact@gomath.com">garnindyo@gmail.com</a>
                            </li>
                            <li className="flex items-center">
                                <MapPinIcon className="h-5 w-5 mr-2" />
                                <span>Perum. Bukit Waringin Blok I No. 27, Bojonggede, Kabupaten Bogor</span>
                            </li>
                            <li className="flex items-center">
                                <ClockIcon className="h-5 w-5 mr-2" />
                                <span>Senin - Sabtu: 08:00 - 20:30</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="text-gray-300 hover:text-white">Profil Pengajar</Link></li>
                            <li><Link to="/levels" className="text-gray-300 hover:text-white">Tingkat Belajar</Link></li>
                            <li><Link to="/system" className="text-gray-300 hover:text-white">Sistem Belajar</Link></li>
                            <li><Link to="/location" className="text-gray-300 hover:text-white">Tempat Belajar</Link></li>
                            <li><Link to="/register" className="text-gray-300 hover:text-white">Pendaftaran</Link></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Pendaftaran</h4>
                        <p className="text-gray-300 mb-4">Pendaftaran dibuka sesuai hari dan jam operasional</p>
                            <Link to="/register" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 inline-block">
                                Daftar Sekarang
                            </Link>
                    </div>
                </div>
                
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} G0-Mat. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}