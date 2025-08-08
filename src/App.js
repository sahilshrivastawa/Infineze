// import Header from './components/Header'; import './index.css';

// function App() { return ( <> <Header />

// {/* Page sections to test navigation */}
//   <section id="home" className="min-h-screen bg-gray-100 pt-20 px-4">
//     <h2 className="text-3xl font-bold mb-4">Home</h2>
//     <p>This is the home section.</p>
//   </section>

//   <section id="about" className="min-h-screen bg-gray-200 pt-20 px-4">
//     <h2 className="text-3xl font-bold mb-4">About Us</h2>
//     <p>This is the about us section.</p>
//   </section>

//   <section id="service" className="min-h-screen bg-gray-300 pt-20 px-4">
//     <h2 className="text-3xl font-bold mb-4">Service</h2>
//     <p>This is the service section.</p>
//   </section>

//   <section id="contact" className="min-h-screen bg-gray-400 pt-20 px-4">
//     <h2 className="text-3xl font-bold mb-4">Contact</h2>
//     <p>This is the contact section.</p>
//   </section>

//   <section id="blogs" className="min-h-screen bg-gray-500 pt-20 px-4">
//     <h2 className="text-3xl font-bold mb-4">Blogs</h2>
//     <p>This is the blogs section.</p>
//   </section>

//   <section id="report" className="min-h-screen bg-gray-600 pt-20 px-4">
//     <h2 className="text-3xl font-bold mb-4">Performance Report</h2>
//     <p>This is the performance report section.</p>
//   </section>
// </>

// ); }

// export default App;

// new  code for header and footer both
// import Header from './components/Header';
// import Footer from './components/Footer';
// import ScrollToTopButton from './components/ScrollToTopButton';
// import './index.css';

// function App() {
//   return (
//     <>
//       <Header />

//       {/* Page sections to test navigation */}
//       <section id="home" className="min-h-screen bg-gray-100 pt-20 px-4">
//         <h2 className="text-3xl font-bold mb-4">Home</h2>
//         <p>This is the home section.</p>
//       </section>

//       <section id="about" className="min-h-screen bg-gray-200 pt-20 px-4">
//         <h2 className="text-3xl font-bold mb-4">About Us</h2>
//         <p>This is the about us section.</p>
//       </section>

//       <section id="service" className="min-h-screen bg-gray-300 pt-20 px-4">
//         <h2 className="text-3xl font-bold mb-4">Service</h2>
//         <p>This is the service section.</p>
//       </section>

//       <section id="contact" className="min-h-screen bg-gray-400 pt-20 px-4">
//         <h2 className="text-3xl font-bold mb-4">Contact</h2>
//         <p>This is the contact section.</p>
//       </section>

//       <section id="blogs" className="min-h-screen bg-gray-500 pt-20 px-4">
//         <h2 className="text-3xl font-bold mb-4">Blogs</h2>
//         <p>This is the blogs section.</p>
//       </section>

//       <section id="report" className="min-h-screen bg-gray-600 pt-20 px-4">
//         <h2 className="text-3xl font-bold mb-4">Performance Report</h2>
//         <p>This is the performance report section.</p>
//       </section>

//       {/* Footer Section */}
//       <Footer />

//       {/* Scroll To Top Button */}
//       <ScrollToTopButton />
//     </>
//   );
// }

// export default App;

// add header and footer components and contact form modal
// import Header from './components/Header';
// import Footer from './components/Footer';
// import ScrollToTopButton from './components/ScrollToTopButton';
// import './index.css';

// function App() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       {/* Header */}
//       <Header />

//       {/* Main Content */}
//       <main className="flex-grow">
//         {/* Sections */}
//         <section id="home" className="min-h-screen bg-gray-100 pt-20 px-4">
//           <h2 className="text-3xl font-bold mb-4">Home</h2>
//           <p>This is the home section.</p>
//         </section>

//         <section id="about" className="min-h-screen bg-gray-200 pt-20 px-4">
//           <h2 className="text-3xl font-bold mb-4">About Us</h2>
//           <p>This is the about us section.</p>
//         </section>

//         <section id="service" className="min-h-screen bg-gray-300 pt-20 px-4">
//           <h2 className="text-3xl font-bold mb-4">Service</h2>
//           <p>This is the service section.</p>
//         </section>

//         <section id="contact" className="min-h-screen bg-gray-400 pt-20 px-4">
//           <h2 className="text-3xl font-bold mb-4">Contact</h2>
//           <p>This is the contact section.</p>
//         </section>

//         <section id="blogs" className="min-h-screen bg-gray-500 pt-20 px-4">
//           <h2 className="text-3xl font-bold mb-4">Blogs</h2>
//           <p>This is the blogs section.</p>
//         </section>

//         <section id="report" className="min-h-screen bg-gray-600 pt-20 px-4">
//           <h2 className="text-3xl font-bold mb-4">Performance Report</h2>
//           <p>This is the performance report section.</p>
//         </section>
//       </main>

//       {/* Footer */}
//       <Footer />

//       {/* Scroll to Top */}
//       <ScrollToTopButton />
//     </div>
//   );
// }

// export default App;

// add header and footer components and contact form modal and hero

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import ScrollToTop from './components/ScrollToTop'; // ✅ Scroll to top

import Hero from './pages/Hero';
import About from './pages/About';
import Service from './pages/Service';
import Blogs from './pages/Blogs';
import Report from './pages/Report';
import Login from './pages/Login';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Compliance from './pages/Compliance';

// ✅ NEW: Import Service Detail Page
import ServiceDetail from './pages/ServiceDetail';

import './index.css';

function App() {
  return (
    <Router>
      <ScrollToTop />

      <div className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Service />} />
            <Route path="/services/:id" element={<ServiceDetail />} /> {/* ✅ New Dynamic Route */}
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/report" element={<Report />} />
            <Route path="/login" element={<Login />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/compliance" element={<Compliance />} />
          </Routes>
        </main>

        <Footer />
        <ScrollToTopButton />
      </div>
    </Router>
  );
}

export default App;