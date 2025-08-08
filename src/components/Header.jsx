// import { useState } from 'react'; import { Menu, X } from 'lucide-react'; // hamburger icons

// export default function Header() { const [menuOpen, setMenuOpen] = useState(false);

// const navLinks = [ { name: 'Home', href: '#home' }, { name: 'About Us', href: '#about' }, { name: 'Service', href: '#service' }, { name: 'Contact', href: '#contact' }, { name: 'Blogs', href: '#blogs' }, { name: 'Performance Report', href: '#report' }, ];

// return ( <header className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50"> <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between"> {/* Logo */} <div className="text-xl font-bold tracking-wider"> <img src="/logo.png" alt="Infineze Logo" className="h-8 w-auto" /> </div>

// {/* Desktop Nav */}
//     <nav className="hidden md:flex space-x-6">
//       {navLinks.map((link) => (
//         <a
//           key={link.name}
//           href={link.href}
//           className="hover:text-gray-400 transition"
//         >
//           {link.name}
//         </a>
//       ))}
//     </nav>

//     {/* Mobile Menu Button */}
//     <button
//       className="md:hidden focus:outline-none"
//       onClick={() => setMenuOpen(!menuOpen)}
//     >
//       {menuOpen ? <X size={28} /> : <Menu size={28} />}
//     </button>
//   </div>

//   {/* Mobile Drawer */}
//   <div
//     className={`fixed top-0 right-0 h-full w-64 bg-gray-800 text-white transform transition-transform duration-300 ease-in-out z-40 shadow-lg ${
//       menuOpen ? 'translate-x-0' : 'translate-x-full'
//     }`}
//   >
//     <div className="p-6 space-y-6">
//       {navLinks.map((link) => (
//         <a
//           key={link.name}
//           href={link.href}
//           className="block text-lg hover:text-gray-300"
//           onClick={() => setMenuOpen(false)}
//         >
//           {link.name}
//         </a>
//       ))}
//     </div>
//   </div>

//   {/* Overlay when menu is open */}
//   {menuOpen && (
//     <div
//       className="fixed inset-0 bg-black bg-opacity-50 z-30"
//       onClick={() => setMenuOpen(false)}
//     />
//   )}
// </header>

// ); }

// from here we start login feaatures also
// import { useState, useEffect } from 'react';
// import { Menu, X, LogIn } from 'lucide-react'; // Importing icons

// export default function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const navLinks = [
//     { name: 'Home', href: '#home' },
//     { name: 'About Us', href: '#about' },
//     { name: 'Service', href: '#service' },
//     { name: 'Contact', href: '#contact' },
//     { name: 'Blogs', href: '#blogs' },
//     { name: 'Performance Report', href: '#report' },
//   ];

//   // Prevent background scroll when menu is open
//   useEffect(() => {
//     document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
//   }, [menuOpen]);

//   // Enable smooth scrolling
//   useEffect(() => {
//     document.documentElement.style.scrollBehavior = 'smooth';
//   }, []);

//   return (
//     <header className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50">
//       <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
//         {/* Logo */}
//         <div className="text-xl font-bold tracking-wider">
//           <img src="/logo.png" alt="Infineze Logo" className="h-8 w-auto" />
//         </div>

//         {/* Desktop Navbar + Login Icon */}
//         <div className="hidden md:flex items-center space-x-4">
//           <nav className="flex space-x-6">
//             {navLinks.map((link) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 className="hover:text-gray-400 transition"
//               >
//                 {link.name}
//               </a>
//             ))}
//           </nav>

//           {/* Login Icon in Circle */}
//           <a
//             href="#login"
//             className="bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition flex items-center justify-center"
//           >
//             <LogIn size={18} />
//           </a>
//         </div>

//         {/* Mobile Hamburger Button */}
//         <button
//           className="md:hidden focus:outline-none"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* Mobile Drawer */}
//       <div
//         className={`fixed top-0 right-0 h-full w-64 bg-gray-800 text-white transform transition-transform duration-300 ease-in-out z-40 shadow-lg ${
//           menuOpen ? 'translate-x-0' : 'translate-x-full'
//         }`}
//       >
//         <div className="p-6 space-y-6">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.href}
//               className="block text-lg hover:text-gray-300"
//               onClick={() => setMenuOpen(false)}
//             >
//               {link.name}
//             </a>
//           ))}

//           {/* Login Icon in Drawer */}
//           <a
//             href="#login"
//             className="block text-lg hover:text-gray-300 flex items-center space-x-2"
//             onClick={() => setMenuOpen(false)}
//           >
//             <LogIn size={20} /> <span>Login</span>
//           </a>
//         </div>
//       </div>

//       {/* Overlay when menu is open */}
//       {menuOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-30"
//           onClick={() => setMenuOpen(false)}
//         />
//       )}
//     </header>
//   );
// }

// add header and footer components and contact form modal with route o another page
import { useState, useEffect } from 'react';
import { Menu, X, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import COMM from '../assets/COMM.png';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'About Us', to: '/about' },
    { name: 'Service', to: '/service' },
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
    <header className="fixed top-0 left-0 w-full bg-[#E4E2DA] text-[#3F3F3D] shadow-md z-20">
      <div className="w-full px-6 h-28 flex items-center justify-between">
        {/* Logo Section */}
        <div className="text-xl font-bold tracking-wider">
          <a href="/" onClick={() => window.location.reload()}>
            <img
              src={COMM}
              alt="Infineze Logo"
              className="h-28 mb-4 mt-2 w-auto object-contain cursor-pointer"
              style={{maxHeight: '100%', minWidth: '120px'}}
            />
          </a>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden md:flex items-center space-x-8 pr-4">
          <nav className="flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="text-[#3F3F3D] hover:text-black transition"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Login Icon */}
          <Link
            to="/login"
            className="bg-[#3F3F3D] hover:bg-[#2d2d2d] p-2 rounded-full transition flex items-center justify-center"
          >
            <LogIn size={18} className="text-white" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden focus:outline-none text-[#3F3F3D]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#E4E2DA] text-[#3F3F3D] transform transition-transform duration-300 ease-in-out z-40 shadow-lg ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="block text-lg hover:text-black transition"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {/* Login Link */}
          <Link
            to="/login"
            className="block text-lg hover:text-black flex items-center space-x-2"
            onClick={() => setMenuOpen(false)}
          >
            <LogIn size={20} /> <span>Login</span>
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