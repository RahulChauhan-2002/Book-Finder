import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import Page Components
import HomePage from './Pages/HomePage';
import SearchPage from './Pages/SearchPage';
import ContactPage from './Pages/ContactPage';

// Import Layout Components
import Navbar from './Pages/Navbar';
import Footer from './Pages/Footer';
import DetailModal from './features/book/DetailModal';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
        <Navbar />
        
        {/* The main content area will grow to push the footer down */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />
        
        {/* The DetailModal is kept here so it can be opened from any page and overlay everything */}
        <DetailModal />
      </div>
    </BrowserRouter>
  );
}