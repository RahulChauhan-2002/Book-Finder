import React from 'react';
import { Link } from 'react-router-dom'; // Import Link
import { FaFacebook, FaTwitter, FaGithub, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <h2 className="text-xl font-bold text-white">Book Finder</h2>
            <p className="text-gray-400">
              An open-source project to explore the vast collection of the Open Library. Built for learning and discovery.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Navigation</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/search" className="hover:text-white">Search</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:text-white">About</a></li>
              {/* This now links to your contact page */}
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white"><span className="sr-only">Facebook</span><FaFacebook className="h-6 w-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white"><span className="sr-only">Instagram</span><FaInstagram className="h-6 w-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white"><span className="sr-only">Twitter</span><FaTwitter className="h-6 w-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white"><span className="sr-only">GitHub</span><FaGithub className="h-6 w-6" /></a>
          </div>
          <p className="mt-4 sm:mt-0 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Book Finder. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};