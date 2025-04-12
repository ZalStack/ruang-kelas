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
                    <div className="bg-blue-500 text-white px-2 py-1 rounded-lg mr-2">
                        <span className="font-bold">Go</span>-<span>Mat</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800">Jago Matematika</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-6 items-center">
                    <Link to="/" className="text-gray-700 hover:text-blue-500">Home</Link>
                    <Link to="/about" className="text-gray-700 hover:text-blue-500">Profil Pengajar</Link>
                    <Link to="/levels" className="text-gray-700 hover:text-blue-500">Tingkat Belajar</Link>
                    <Link to="/system" className="text-gray-700 hover:text-blue-500">Sistem Belajar</Link>
                    <Link to="/location" className="text-gray-700 hover:text-blue-500">Tempat Belajar</Link>
                    <Link to="/testimonials" className="text-gray-700 hover:text-blue-500">Testimoni</Link>
                    <Link to="/register" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">Daftar Sekarang</Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden text-gray-700 focus:outline-none"
                >
                    {menuOpen ? (
                        <XMarkIcon className="h-6 w-6" />
                    ) : (
                        <Bars3Icon className="h-6 w-6" />
                    )}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {menuOpen && (
                <div className="md:hidden bg-white shadow-md px-6 pb-4 space-y-4">
                    <Link to="/" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-500">Home</Link>
                    <Link to="/about" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-500">Profil Pengajar</Link>
                    <Link to="/levels" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-500">Tingkat Belajar</Link>
                    <Link to="/system" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-500">Sistem Belajar</Link>
                    <Link to="/location" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-500">Tempat Belajar</Link>
                    <Link to="/testimonials" onClick={toggleMenu} className="block text-gray-700 hover:text-blue-500">Testimoni</Link>
                    <Link to="/register" onClick={toggleMenu} className="block text-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                        Daftar Sekarang
                    </Link>
                </div>
            )}
        </header>
    );
}
