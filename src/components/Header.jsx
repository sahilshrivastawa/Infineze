import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import COMM from '../assets/COMM.png';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'About Us', to: '/about' },
    { name: 'Service', to: '/service/' },
    { name: 'Blogs', to: '/blogs' },
    { name: 'Performance Report', to: '/report' },
  ];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full bg-[#E4E2DA] text-[#3F3F3D] z-20 shadow-sm">
      <div className="w-full h-20 xs:h-20 sm:h-20 flex items-center justify-between overflow-hidden px-2">
        {/* Logo Section */}
        <div className="flex-1 flex justify-start items-center pl-0 m-0 ml-0 w-full">
          <a href="/" onClick={() => window.location.reload()} className="block m-0 p-0">
            <img
              src={COMM}
              alt="Infineze Logo"
              className="h-full w-auto object-contain cursor-pointer -m-4 p-0"
              style={{ maxHeight: '160px', minWidth: '80px' }}
            />
          </a>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden md:flex flex-1 justify-end items-center space-x-3 sm:space-x-6 pr-2 lg:pr-6">
          <nav className="flex space-x-3 sm:space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="text-[#3F3F3D] hover:text-[#007AFF] hover:underline transition text-base lg:text-lg"
                style={{ textDecorationColor: '#007AFF' }}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden focus:outline-none text-[#3F3F3D] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-4/5 max-w-xs bg-[#E4E2DA] text-[#3F3F3D] transform transition-transform duration-300 ease-in-out z-40 shadow-lg ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
        style={{ minWidth: '200px' }}
      >
        <div className="p-4 pt-10 space-y-4 flex-1 overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="block text-base xs:text-lg py-2 hover:text-black hover:underline transition"
              style={{ textDecorationColor: '#007AFF' }}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {/* Login Link */}
          <Link
            to="/login"
            className="block text-base xs:text-lg py-2 hover:text-black hover:underline items-center space-x-2"
            style={{ textDecorationColor: '#007AFF' }}
            onClick={() => setMenuOpen(false)}
          >
            <span>Login</span>
          </Link>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}