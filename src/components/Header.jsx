import { Link } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <header className="bg-white shadow-md fixed w-full z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1.5 rounded-lg mr-2">
                        <span className="font-bold text-lg">RK</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800">Ruang Kelas</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-6 items-center">
                    <Link to="/" className="text-gray-700 hover:text-blue-600 transition">Home</Link>
                    <Link to="/about" className="text-gray-700 hover:text-blue-600 transition">Pengajar</Link>
                    <Link to="/levels" className="text-gray-700 hover:text-blue-600 transition">Program</Link>
                    <Link to="/system" className="text-gray-700 hover:text-blue-600 transition">Sistem</Link>
                    <Link to="/location" className="text-gray-700 hover:text-blue-600 transition">Tempat</Link>
                    <Link to="/testimonials" className="text-gray-700 hover:text-blue-600 transition">Testimoni</Link>
                    <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Daftar</Link>
                </nav>

                {/* Mobile Menu Button */}
                <button onClick={toggleMenu} className="md:hidden text-gray-700 focus:outline-none">
                    {menuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {menuOpen && (
                <div className="md:hidden bg-white shadow-md px-6 pb-4 space-y-4">
                    <Link to="/" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-600">Home</Link>
                    <Link to="/about" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-600">Pengajar</Link>
                    <Link to="/levels" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-600">Program</Link>
                    <Link to="/system" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-600">Sistem</Link>
                    <Link to="/location" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-600">Tempat</Link>
                    <Link to="/testimonials" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-600">Testimoni</Link>
                    <Link to="/register" onClick={toggleMenu} className="block text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        Daftar
                    </Link>
                </div>
            )}
        </header>
    );
}