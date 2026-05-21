import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import Home from './pages/Home';
import About from './pages/About';
import Levels from './pages/Levels';
import System from './pages/System';
import Location from './pages/Location';
import Testimonials from './pages/Testimonials';
import Register from './pages/Register';
import { APP_NAME } from './utils/constants';

export default function App() {
  useEffect(() => {
    document.title = `${APP_NAME} - Bimbel Matematika, Fisika, Kimia`;
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/levels" element={<Levels />} />
            <Route path="/system" element={<System />} />
            <Route path="/location" element={<Location />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
        <AIChat />
      </div>
    </Router>
  );
}