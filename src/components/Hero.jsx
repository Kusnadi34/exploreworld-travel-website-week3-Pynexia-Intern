import React from 'react';
import { Search } from 'lucide-react';

const Hero = ({ searchTerm, setSearchTerm, filterRegion, setFilterRegion, filterBudget, setFilterBudget }) => {
  
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    if (e.target.value.length > 0) {
      document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative w-full h-[85vh] flex items-center justify-center mt-20">
      <div 
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80')` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-6xl drop-shadow-lg">
          Explore the World's Beauty With Us
        </h1>
        <p className="mb-10 text-lg text-gray-200 md:text-xl drop-shadow">
          Find your dream vacation package and create unforgettable memories.
        </p>

        <div className="flex flex-col items-center gap-4 p-4 bg-white shadow-2xl rounded-xl md:flex-row">
          <div className="relative flex-1 w-full">
            <Search className="absolute text-gray-400 left-3 top-3" size={20} />
            <input 
              type="text" 
              placeholder="Search destinations or countries..." 
              className="w-full py-3 pl-10 pr-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>

          <select 
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filterRegion}
            onChange={(e) => setFilterRegion(e.target.value)}
          >
            <option value="All">All Regions</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="America">America</option>
          </select>

          <select 
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filterBudget}
            onChange={(e) => setFilterBudget(e.target.value)}
          >
            <option value="All">All Prices</option>
            <option value="1000">Under $1,000</option>
            <option value="1500">Under $1,500</option>
            <option value="2500">Under $2,500</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Hero;