import { Link } from 'react-router-dom';
import { PhoneIcon, EnvelopeIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/outline';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-blue-500 to-purple-500 px-2 py-1 rounded">RK</span> Ruang Kelas
                        </h3>
                        <p className="text-gray-400">Bimbingan belajar Matematika, Fisika, dan Kimia untuk SD, SMP, dan SMA.</p>
                    </div>
                
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Kontak</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li className="flex items-center">
                                <PhoneIcon className="h-5 w-5 mr-2 text-blue-400" />
                                <a href="tel:+6281284888239" className="hover:text-white">+62 812-8488-8239</a>
                            </li>
                            <li className="flex items-center">
                                <EnvelopeIcon className="h-5 w-5 mr-2 text-blue-400" />
                                <a href="mailto:ruangkelas@gmail.com" className="hover:text-white">ruangkelas@gmail.com</a>
                            </li>
                            <li className="flex items-center">
                                <MapPinIcon className="h-5 w-5 mr-2 text-blue-400" />
                                <span>Bojonggede, Kabupaten Bogor</span>
                            </li>
                            <li className="flex items-center">
                                <ClockIcon className="h-5 w-5 mr-2 text-blue-400" />
                                <span>Senin - Sabtu: 08:00 - 20:30</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Menu</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="text-gray-400 hover:text-white">Pengajar</Link></li>
                            <li><Link to="/levels" className="text-gray-400 hover:text-white">Program</Link></li>
                            <li><Link to="/system" className="text-gray-400 hover:text-white">Sistem Belajar</Link></li>
                            <li><Link to="/location" className="text-gray-400 hover:text-white">Tempat Belajar</Link></li>
                            <li><Link to="/register" className="text-gray-400 hover:text-white">Pendaftaran</Link></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Pendaftaran</h4>
                        <p className="text-gray-400 mb-4">Buka pendaftaran setiap hari operasional.</p>
                        <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 inline-block transition">
                            Daftar Sekarang
                        </Link>
                    </div>
                </div>
                
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Ruang Kelas. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}