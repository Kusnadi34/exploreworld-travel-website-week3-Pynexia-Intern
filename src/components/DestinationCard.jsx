import React from 'react';
import { Star, Clock, MapPin } from 'lucide-react';

const DestinationCard = ({ data, onBook }) => {
  return (
    <div className="flex flex-col overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-2xl hover:shadow-2xl group">
      <div className="relative overflow-hidden h-60">
        <img 
          src={data.image} 
          alt={data.name} 
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute px-3 py-1 text-xs font-bold text-blue-600 rounded-full shadow-sm top-4 left-4 bg-white/90 backdrop-blur-sm">
          {data.region}
        </div>
      </div>

      <div className="flex flex-col flex-grow p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{data.name}</h3>
            <p className="flex items-center gap-1 mt-1 text-sm text-gray-500">
              <MapPin size={14} /> {data.country}
            </p>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 text-sm font-semibold text-yellow-600 rounded bg-yellow-50">
            <Star size={16} fill="currentColor" /> {data.rating}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2 mb-4 text-sm text-gray-500">
          <Clock size={16} /> {data.duration} 
          <span className="text-gray-300">|</span> 
          <span>{data.reviews} reviews</span>
        </div>

        <div className="flex items-center justify-between pt-4 mt-auto border-t border-gray-100">
          <div>
            <span className="block text-xs text-gray-500">Starting from</span>
            <span className="text-2xl font-bold text-blue-600">${data.price}</span>
            <span className="text-xs text-gray-500">/person</span>
          </div>
          <button 
            onClick={() => onBook(data)}
            className="bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-600 transition"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;