// import {
//   FaWhatsapp,
//   FaLinkedin,
//   FaInstagram,
//   FaTwitter,
//   FaFacebook,
//   FaYoutube,
// } from 'react-icons/fa';

// export default function Footer() {
//   return (
//     <footer className="bg-gray-900 text-white pt-10">
//       <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 pb-10">
//         {/* Helpful Links */}
//         <div>
//           <h3 className="font-semibold text-lg mb-4">Helpful Links</h3>
//           <ul className="space-y-2 text-sm text-gray-400">
//             <li><a href="#home" className="hover:text-white">Home</a></li>
//             <li><a href="#about" className="hover:text-white">About Us</a></li>
//             <li><a href="#service" className="hover:text-white">Services</a></li>
//             <li><a href="#blogs" className="hover:text-white">Blogs</a></li>
//           </ul>
//         </div>

//         {/* Get in Touch + Button */}
//         <div>
//           <h3 className="font-semibold text-lg mb-4">Get In Touch</h3>
//           <p className="text-sm text-gray-400 mb-4">
//             Want to discuss a project or just say hello? Click below.
//           </p>
//           <button
//             className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-md transition"
//             onClick={() => {
//               alert('Contact form will open here.');
//             }}
//           >
//             Connect Us
//           </button>
//         </div>

//         {/* Our Address */}
//         <div>
//           <h3 className="font-semibold text-lg mb-4">Our Address</h3>
//           <p className="text-sm text-gray-400">
//             Infineze Pvt. Ltd.<br />
//             New Delhi, India<br />
//             support@infineze.com
//           </p>
//         </div>

//         {/* Terms & Compliance */}
//         <div>
//           <h3 className="font-semibold text-lg mb-4">Terms & Compliance</h3>
//           <ul className="space-y-2 text-sm text-gray-400">
//             <li><a href="/terms" className="hover:text-white">Terms & Conditions</a></li>
//             <li><a href="/compliance" className="hover:text-white">Compliance Policy</a></li>
//             <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
//           </ul>
//         </div>
//       </div>

//       {/* Social Media Icons */}
//       <div className="max-w-7xl mx-auto px-4 pb-6 flex flex-wrap justify-center gap-4">
//         <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">
//           <FaWhatsapp size={22} className="text-gray-400 hover:text-green-500 transition" />
//         </a>
//         <a href="https://linkedin.com/company/your-company" target="_blank" rel="noreferrer">
//           <FaLinkedin size={22} className="text-gray-400 hover:text-blue-400 transition" />
//         </a>
//         <a href="https://instagram.com/your-handle" target="_blank" rel="noreferrer">
//           <FaInstagram size={22} className="text-gray-400 hover:text-pink-400 transition" />
//         </a>
//         <a href="https://twitter.com/your-handle" target="_blank" rel="noreferrer">
//           <FaTwitter size={22} className="text-gray-400 hover:text-blue-400 transition" />
//         </a>
//         <a href="https://facebook.com/your-page" target="_blank" rel="noreferrer">
//           <FaFacebook size={22} className="text-gray-400 hover:text-blue-600 transition" />
//         </a>
//         <a href="https://youtube.com/your-channel" target="_blank" rel="noreferrer">
//           <FaYoutube size={22} className="text-gray-400 hover:text-red-600 transition" />
//         </a>
//       </div>

//       {/* Bottom Copyright */}
//       <div className="bg-gray-800 text-center py-4 text-sm text-gray-400 border-t border-gray-700">
//         © 2025 Infineze. All rights reserved.
//       </div>
//     </footer>
//   );
// }

// footer component with header and scroll to top button and contact form modal
// import { useState } from 'react';
// import {
//   FaWhatsapp,
//   FaLinkedin,
//   FaInstagram,
//   FaTwitter,
//   FaFacebook,
//   FaYoutube,
// } from 'react-icons/fa';

// export default function Footer() {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const handleOpenModal = () => setIsModalOpen(true);
//   const handleCloseModal = () => setIsModalOpen(false);

//   return (
//     <footer className="bg-gray-900 text-white pt-10 relative">
//       {/* Contact Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-4">
//           <div className="bg-white text-black rounded-lg shadow-xl w-full max-w-3xl p-6 relative">
//             <button
//               className="absolute top-2 right-4 text-gray-600 text-xl hover:text-red-500"
//               onClick={handleCloseModal}
//             >
//               &times;
//             </button>
//             <h2 className="text-2xl font-bold mb-4">Get In Touch With INFINEZE</h2>
//             <div className="grid md:grid-cols-2 gap-6">
//               {/* Left side (Address) */}
//               <div className="bg-gray-100 p-4 rounded-lg">
//                 <h3 className="font-semibold mb-2 text-blue-700">Contact Information</h3>
//                 <p className="text-sm">INFINEZE Financial Services</p>
//                 <p className="text-sm">123 Business District</p>
//                 <p className="text-sm mb-2">Mumbai 400001, Maharashtra, India</p>
//                 <p className="text-sm"><strong>Phone:</strong> +91 98765 43210</p>
//                 <p className="text-sm"><strong>Email:</strong> support@infineze.com</p>
//                 <p className="text-sm mt-2"><strong>Hours:</strong><br />
//                   Mon–Fri: 9 AM – 6 PM<br />
//                   Sat: 9 AM – 2 PM<br />
//                   Sun: Closed
//                 </p>
//               </div>
//               {/* Right side (Form Placeholder) */}
//               <div>
//                 <h3 className="font-semibold mb-2">Send Us a Message</h3>
//                 <p className="text-sm mb-4 text-gray-600">Form integration coming soon...</p>
//                 {/* Replace with real form later */}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Main Footer Content */}
//       <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 pb-10">
//         {/* Helpful Links */}
//         <div>
//           <h3 className="font-semibold text-lg mb-4">Helpful Links</h3>
//           <ul className="space-y-2 text-sm text-gray-400">
//             <li><a href="#home" className="hover:text-white">Home</a></li>
//             <li><a href="#about" className="hover:text-white">About Us</a></li>
//             <li><a href="#service" className="hover:text-white">Services</a></li>
//             <li><a href="#blogs" className="hover:text-white">Blogs</a></li>
//           </ul>
//         </div>

//         {/* Get in Touch */}
//         <div>
//           <h3 className="font-semibold text-lg mb-4">Get In Touch</h3>
//           <p className="text-sm text-gray-400 mb-4">
//             Want to discuss a project or just say hello? Click below.
//           </p>
//           <button
//             className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-md transition"
//             onClick={handleOpenModal}
//           >
//             Connect Us
//           </button>
//         </div>

//         {/* Our Address */}
//         <div>
//           <h3 className="font-semibold text-lg mb-4">Our Address</h3>
//           <p className="text-sm text-gray-400">
//             Infineze Pvt. Ltd.<br />
//             New Delhi, India<br />
//             support@infineze.com
//           </p>
//         </div>

//         {/* Terms & Compliance */}
//         <div>
//           <h3 className="font-semibold text-lg mb-4">Terms & Compliance</h3>
//           <ul className="space-y-2 text-sm text-gray-400">
//             <li><a href="/terms" className="hover:text-white">Terms & Conditions</a></li>
//             <li><a href="/compliance" className="hover:text-white">Compliance Policy</a></li>
//             <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
//           </ul>
//         </div>
//       </div>

//       {/* Social Media Icons */}
//       <div className="max-w-7xl mx-auto px-4 pb-6 flex flex-wrap justify-center gap-4">
//         <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">
//           <FaWhatsapp size={22} className="text-gray-400 hover:text-green-500 transition" />
//         </a>
//         <a href="https://linkedin.com/company/your-company" target="_blank" rel="noreferrer">
//           <FaLinkedin size={22} className="text-gray-400 hover:text-blue-400 transition" />
//         </a>
//         <a href="https://instagram.com/your-handle" target="_blank" rel="noreferrer">
//           <FaInstagram size={22} className="text-gray-400 hover:text-pink-400 transition" />
//         </a>
//         <a href="https://twitter.com/your-handle" target="_blank" rel="noreferrer">
//           <FaTwitter size={22} className="text-gray-400 hover:text-blue-400 transition" />
//         </a>
//         <a href="https://facebook.com/your-page" target="_blank" rel="noreferrer">
//           <FaFacebook size={22} className="text-gray-400 hover:text-blue-600 transition" />
//         </a>
//         <a href="https://youtube.com/your-channel" target="_blank" rel="noreferrer">
//           <FaYoutube size={22} className="text-gray-400 hover:text-red-600 transition" />
//         </a>
//       </div>

//       {/* Bottom Line */}
//       <div className="bg-gray-800 text-center py-4 text-sm text-gray-400 border-t border-gray-700">
//         © 2025 Infineze. All rights reserved.
//       </div>
//     </footer>
//   );
// }
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaWhatsapp,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaYoutube,
} from 'react-icons/fa';

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <footer className="pt-10 relative" style={{ backgroundColor: "#4F4F4D", color: "#F5F2E9" }}>

      {/* Contact Modal (Only triggered by footer button) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-4">
          <div className="bg-white text-black rounded-lg shadow-xl w-full max-w-4xl p-6 relative">
            <button
              className="absolute top-2 right-4 text-gray-600 text-xl hover:text-red-500"
              onClick={handleCloseModal}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center">Get In Touch With INFINEZE</h2>
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Contact Info */}
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="font-semibold mb-2 text-blue-700">Contact Information</h3>
                <p className="text-sm">INFINEZE Financial Services</p>
                <p className="text-sm">123 Business District</p>
                <p className="text-sm mb-2">Mumbai 400001, Maharashtra, India</p>
                <p className="text-sm"><strong>Phone:</strong> +91 98765 43210</p>
                <p className="text-sm"><strong>Email:</strong> support@infineze.com</p>
                <p className="text-sm mt-2"><strong>Hours:</strong><br />
                  Mon–Fri: 9 AM – 6 PM<br />
                  Sat: 9 AM – 2 PM<br />
                  Sun: Closed
                </p>
              </div>

              {/* Contact Form */}
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="border rounded px-3 py-2 w-full" />
                  <input type="text" placeholder="Last Name" className="border rounded px-3 py-2 w-full" />
                </div>
                <input type="email" placeholder="Email Address" className="border rounded px-3 py-2 w-full" />
                <input type="tel" placeholder="Phone Number" className="border rounded px-3 py-2 w-full" />
                <select className="border rounded px-3 py-2 w-full">
                  <option disabled selected>Select Service Interest</option>
                  <option>ETF & Bond Fund Management</option>
                  <option>Equity & Derivatives Fund Management</option>
                  <option>High Conviction & Hedge Trading</option>
                  <option>Multi-Asset Fund Management</option>
                  <option>Capital Growth Plan</option>
                  <option>Smart Investment Plan</option>
                </select>
                <textarea rows="3" placeholder="Your Message" className="border rounded px-3 py-2 w-full" />
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded w-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 pb-10">
        
        {/* Helpful Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Helpful Links</h3>
          <ul className="space-y-2 text-sm" style={{ color: "#F5F2E9" }}>
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/service" className="hover:text-white">Service</Link></li>
            <li><Link to="/blogs" className="hover:text-white">Blogs</Link></li>
          </ul>
        </div>

        {/* Connect Us Button */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Get In Touch</h3>
          <p className="text-sm mb-4">
            Want to discuss a project or just say hello? Click below.
          </p>
          <button
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-md transition"
            onClick={handleOpenModal}
          >
            Connect Us
          </button>
        </div>

        {/* Address */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Our Address</h3>
          <p className="text-sm text-gray-400">
            Infineze Pvt. Ltd.<br />
            New Delhi, India<br />
            support@infineze.com
          </p>
        </div>

        {/* Terms & Compliance */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Terms & Compliance</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
            <li><Link to="/compliance" className="hover:text-white">Compliance Policy</Link></li>
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      {/* Social Media Icons */}
      <div className="max-w-7xl mx-auto px-4 pb-6 flex flex-wrap justify-center gap-4">
        <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">
          <FaWhatsapp size={22} className="text-gray-400 hover:text-green-500 transition" />
        </a>
        <a href="https://linkedin.com/company/your-company" target="_blank" rel="noreferrer">
          <FaLinkedin size={22} className="text-gray-400 hover:text-blue-400 transition" />
        </a>
        <a href="https://instagram.com/your-handle" target="_blank" rel="noreferrer">
          <FaInstagram size={22} className="text-gray-400 hover:text-pink-400 transition" />
        </a>
        <a href="https://twitter.com/your-handle" target="_blank" rel="noreferrer">
          <FaTwitter size={22} className="text-gray-400 hover:text-blue-400 transition" />
        </a>
        <a href="https://facebook.com/your-page" target="_blank" rel="noreferrer">
          <FaFacebook size={22} className="text-gray-400 hover:text-blue-600 transition" />
        </a>
        <a href="https://youtube.com/your-channel" target="_blank" rel="noreferrer">
          <FaYoutube size={22} className="text-gray-400 hover:text-red-600 transition" />
        </a>
      </div>

      {/* Footer Bottom Line */}
      <div className="text-center py-4 text-sm border-t border-gray-700" style={{ color: "#F5F2E9" }}>
        © 2025 Infineze. All rights reserved.
      </div>
    </footer>
  );
}