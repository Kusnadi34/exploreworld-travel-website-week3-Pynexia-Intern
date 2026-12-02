import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="pt-16 pb-8 text-white bg-gray-900">
      <div className="grid grid-cols-1 gap-8 px-4 mx-auto mb-12 max-w-7xl md:grid-cols-4">
        <div className="col-span-1 md:col-span-2">
          <h2 className="mb-4 text-2xl font-bold text-blue-500">ExploreWorld</h2>
          <p className="max-w-sm text-gray-400">
            A leading travel agency providing luxurious and unforgettable travel experiences across the globe.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/packages" className="hover:text-white">Packages</Link></li>
            <li><Link to="/reviews" className="hover:text-white">Reviews</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Contact Us</h4>
          <ul className="space-y-2 text-gray-400">
            <li>hello@exploreworld.com</li>
            <li>+62 812 3456 7890</li>
            <li>Jakarta, Indonesia</li>
          </ul>
        </div>
      </div>
      <div className="px-4 pt-8 mx-auto text-sm text-center text-gray-500 border-t border-gray-800 max-w-7xl">
        &copy; {new Date().getFullYear()} ExploreWorld Travel Website Nana Kusnadi Pynexia Tech Internship. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;