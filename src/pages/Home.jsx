import React, { useState, useMemo } from 'react';
import Hero from '../components/Hero.jsx';
import DestinationCard from '../components/DestinationCard.jsx';
import BookingModal from '../components/BookingModal.jsx';
import { destinationsData } from '../data.js';
import { ShieldCheck, HeadphonesIcon, Wallet } from 'lucide-react';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRegion, setFilterRegion] = useState("All");
  const [filterBudget, setFilterBudget] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDest, setSelectedDest] = useState(null);

  const filteredDestinations = useMemo(() => {
    return destinationsData.filter((dest) => {
      const matchSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) || dest.country.toLowerCase().includes(searchTerm.toLowerCase());
      const matchRegion = filterRegion === "All" ? true : dest.region === filterRegion;
      let matchBudget = true;
      if (filterBudget !== "All") matchBudget = dest.price <= parseInt(filterBudget);
      return matchSearch && matchRegion && matchBudget;
    });
  }, [searchTerm, filterRegion, filterBudget]);

  const handleResetFilter = () => {
    setSearchTerm("");
    setFilterRegion("All");
    setFilterBudget("All");
  };

  const handleBookNow = (dest) => {
    setSelectedDest(dest);
    setIsModalOpen(true);
  };

  return (
    <div>
      <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} filterRegion={filterRegion} setFilterRegion={setFilterRegion} filterBudget={filterBudget} setFilterBudget={setFilterBudget} />
      
      <main className="px-4 py-16 mx-auto max-w-7xl">
        <div id="destinations" className="mb-12">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-800">Popular Destinations</h2>
            <p className="mt-2 text-gray-500">Choose your dream adventure from our best collection.</p>
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredDestinations.map((dest) => (
                <DestinationCard key={dest.id} data={dest} onBook={handleBookNow} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-white border border-gray-100 rounded-2xl">
              <div className="mb-4 text-6xl">🔍</div>
              <h3 className="mb-2 text-xl font-bold text-gray-800">No Destinations Found</h3>
              <button onClick={handleResetFilter} className="px-6 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">Reset Filter</button>
            </div>
          )}
        </div>
        
        {/* Why Choose Us Section */}
        <div className="grid grid-cols-1 gap-8 mb-20 text-center md:grid-cols-3">
          <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 text-blue-600 rounded-full bg-blue-50">
              <ShieldCheck size={32} />
            </div>
            <h3 className="mb-2 text-lg font-bold">Safe & Trusted</h3>
            <p className="text-sm text-gray-500">Official partnerships with the world's best hotels and airlines.</p>
          </div>
          <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 text-blue-600 rounded-full bg-blue-50">
              <Wallet size={32} />
            </div>
            <h3 className="mb-2 text-lg font-bold">Transparent Pricing</h3>
            <p className="text-sm text-gray-500">No hidden fees. What you see is what you pay.</p>
          </div>
          <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 text-blue-600 rounded-full bg-blue-50">
              <HeadphonesIcon size={32} />
            </div>
            <h3 className="mb-2 text-lg font-bold">24/7 Support</h3>
            <p className="text-sm text-gray-500">Our customer service team is ready to help you anytime.</p>
          </div>
        </div>
      </main>

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} selectedDest={selectedDest} />
    </div>
  );
};

export default Home;