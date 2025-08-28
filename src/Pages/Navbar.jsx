import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" onClick={closeMenu} className="flex items-center space-x-2">
              <span className="text-2xl">📚</span>
              <span className="text-xl font-bold text-white">Book Finder</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="text-indigo-100 hover:bg-white/10 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</Link>
              <Link to="/search" className="text-indigo-100 hover:bg-white/10 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Search Books</Link>
              <Link to="/search" className="text-indigo-100 hover:bg-white/10 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Featured</Link>
              <Link to="/contact" className="text-indigo-100 hover:bg-white/10 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</Link>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-white/20 inline-flex items-center justify-center p-2 rounded-md text-indigo-100 hover:text-white hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={closeMenu} className="text-indigo-100 hover:bg-white/10 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Home</Link>
            <Link to="/search" onClick={closeMenu} className="text-indigo-100 hover:bg-white/10 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Search Books</Link>
            <Link to="/search" onClick={closeMenu} className="text-indigo-100 hover:bg-white/10 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Featured</Link>
            <Link to="/contact" onClick={closeMenu} className="text-indigo-100 hover:bg-white/10 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}