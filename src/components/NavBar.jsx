import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "text-blue-600 font-bold" : "text-gray-600 hover:text-blue-600";

  return (
    <nav className="fixed top-0 z-50 w-full bg-white shadow-md">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <Compass className="text-blue-600" size={32} />
            <span className="text-2xl font-bold tracking-tight text-gray-800">ExploreWorld</span>
          </Link>

          {/* Desktop Menu */}
          <div className="items-center hidden space-x-8 md:flex">
            <Link to="/" className={`font-medium transition ${isActive('/')}`}>Destinations</Link>
            <Link to="/packages" className={`font-medium transition ${isActive('/packages')}`}>Packages</Link>
            <Link to="/reviews" className={`font-medium transition ${isActive('/reviews')}`}>Reviews</Link>
            <Link to="/contact" className={`font-medium transition ${isActive('/contact')}`}>Contact</Link>
            
            <Link to="/book" className="px-6 py-2 font-medium text-white transition bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 shadow-blue-200">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-blue-600 focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="bg-white border-t md:hidden">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 font-medium text-gray-700 rounded-md hover:bg-gray-50">Destinations</Link>
            <Link to="/packages" className="block px-3 py-2 font-medium text-gray-700 rounded-md hover:bg-gray-50">Packages</Link>
            <Link to="/reviews" className="block px-3 py-2 font-medium text-gray-700 rounded-md hover:bg-gray-50">Reviews</Link>
            <Link to="/contact" className="block px-3 py-2 font-medium text-gray-700 rounded-md hover:bg-gray-50">Contact</Link>
            <Link to="/book" className="block w-full px-6 py-3 mt-4 font-medium text-center text-white transition bg-blue-600 rounded-md hover:bg-blue-700">
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;