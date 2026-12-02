import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviewsData = [
  { id: 1, name: "Budi Santoso", role: "Traveler from Jakarta", text: "An amazing experience in Switzerland! The guide was very friendly and the accommodations chosen were luxurious. Highly recommended.", rating: 5 },
  { id: 2, name: "Siti Aminah", role: "Solo Traveler", text: "As a woman traveling alone, I felt very safe. All schedules were on time and the ExploreWorld team was very responsive.", rating: 5 },
  { id: 3, name: "Andi Wijaya", role: "Family Trip", text: "Taking the kids to Bali was so much fun. The package was complete and there were no hidden fees. Thank you!", rating: 4 },
  { id: 4, name: "Rina Melati", role: "Honeymooner", text: "Santorini has always been a dream. Through ExploreWorld, everything went smoothly from registration to returning to Indonesia.", rating: 5 },
];

const Reviews = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-6xl px-4 mx-auto">
        
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">What Our Travelers Say</h1>
          <p className="max-w-2xl mx-auto text-gray-600">
            Thousands of customers have trusted us with their dream vacations. Here are a few of their stories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {reviewsData.map((review) => (
            <div key={review.id} className="relative p-8 bg-white border border-gray-100 shadow-sm rounded-2xl">
              <Quote className="absolute opacity-50 top-6 right-8 text-blue-50" size={64} />
              
              <div className="flex mb-4 text-yellow-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              
              <p className="relative z-10 mb-6 italic text-gray-700">"{review.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 text-xl font-bold text-blue-600 bg-blue-100 rounded-full">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Reviews;