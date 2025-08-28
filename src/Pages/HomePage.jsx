import React from 'react';
import { Link } from 'react-router-dom';
import FeaturesSection from './FeaturesSection'; // <-- 1. IMPORT the new component

export default function HomePage() {
  return (
    // Use a React Fragment <> to wrap multiple components
    <>
      <header className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-24 lg:py-32">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6">
              <span className="text-4xl">📚</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Book Finder
            </h1>
            <p className="text-xl text-indigo-100 max-w-2xl mx-auto mb-10">
              Discover millions of books from the Open Library collection.
              Explore endless possibilities.
            </p>
            
            <Link
              to="/search"
              className="inline-block bg-white text-indigo-600 font-semibold px-8 py-4 rounded-lg shadow-lg text-lg hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
            >
              Start Searching Now
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
      </header>

      <FeaturesSection /> {/* <-- 2. ADD the new component here */}
    </>
  );
}