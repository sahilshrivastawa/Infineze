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