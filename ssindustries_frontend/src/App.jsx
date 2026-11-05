import React from 'react';
// Purane imports comment out kar diye hain taki unused vars ki warning na aaye
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
// import Navbar from './components/Navbar';
import './App.css';
// import Footer from './components/Footer';
// import AboutUs from './pages/AboutUs';
// import CustomFurniture from './pages/CustomFurniture';
// import FAQ from './components/HomeSections/Faq';
// import Careers from './pages/Careers';
// import TermsOfService from './pages/Terms';
// import PrivacyPolicy from './pages/PrivacyPolicy';
// import ContactUs from './pages/ContactUs';
// import GetAQuote from './pages/GetAQuote';
// import VideoConsultation from './pages/VideoConsultation';
// import ScrollToTop from './components/ScrollToTop';
// import BackToTop from './components/BackToTop';

function App() {
  return (
    <>
      {/* Maintenance Mode UI */}
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at center, #081b29 0%, #000000 100%)',
        color: '#ffffff',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        textAlign: 'center',
        padding: '20px'
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '900',
          marginBottom: '15px',
          color: '#00f3ff',
          textShadow: '0 0 10px rgba(0, 243, 255, 0.8), 0 0 20px rgba(0, 243, 255, 0.5), 0 0 40px rgba(0, 243, 255, 0.3)',
          letterSpacing: '2px'
        }}>
          MAINTENANCE MODE
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: '#8ab4f8',
          maxWidth: '500px',
          lineHeight: '1.6',
          fontWeight: '400'
        }}>
          We are currently upgrading our website to bring you a better experience. Please check back soon!
        </p>
      </div>

      {/* Purana Code Commented Out 👇 */}
      {/* 
      <Router>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about-us" element={<AboutUs />} />
          <Route path="custom-furniture" element={<CustomFurniture />} />
          <Route path="faqs" element={<FAQ />} />
          <Route path="careers" element={<Careers />} />
          <Route path="terms-of-service" element={<TermsOfService />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="contact-us" element={<ContactUs />} />
          <Route path="get-a-quote" element={<GetAQuote />} />
          <Route path="video-call" element={<VideoConsultation />} />
        </Routes>
        <Footer />
        <BackToTop />
      </Router> 
      */}
    </>
  );
}

export default App;