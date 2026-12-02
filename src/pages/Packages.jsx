import React, { useState, useMemo } from 'react';
import DestinationCard from '../components/DestinationCard.jsx';
import { destinationsData } from '../data.js';
import { useNavigate } from 'react-router-dom';

const Packages = () => {
  const [filterRegion, setFilterRegion] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const navigate = useNavigate();

  const displayData = useMemo(() => {
    let result = destinationsData;

    if (filterRegion !== "All") {
      result = result.filter(item => item.region === filterRegion);
    }

    if (sortOrder === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [filterRegion, sortOrder]);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl">
        
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Our Tour Packages</h1>
          <p className="max-w-2xl mx-auto text-gray-600">
            Find the perfect adventure. Filter by region or sort by price to match your budget.
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 p-4 mb-10 bg-white border border-gray-100 shadow-sm md:flex-row rounded-xl">
          <div className="flex w-full gap-2 pb-2 overflow-x-auto md:w-auto md:pb-0">
            {['All', 'Asia', 'Europe', 'America'].map(region => (
              <button
                key={region}
                onClick={() => setFilterRegion(region)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  filterRegion === region ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          <div className="w-full md:w-auto">
            <select 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg md:w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="default">Sort by: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayData.map(dest => (
            <DestinationCard 
              key={dest.id} 
              data={dest} 
              onBook={() => navigate('/book')} 
            />
          ))}
        </div>

        {displayData.length === 0 && (
          <div className="py-20 text-center bg-white border border-gray-100 rounded-2xl">
            <h3 className="mb-2 text-xl font-bold text-gray-800">No packages found</h3>
            <p className="text-gray-500">Try another region filter.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Packages;