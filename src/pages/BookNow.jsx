import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { destinationsData } from '../data.js';
import { Calendar, Users, CreditCard, CheckCircle } from 'lucide-react';

const BookNow = () => {
  const [selectedTourId, setSelectedTourId] = useState(destinationsData[0].id);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [isBooked, setIsBooked] = useState(false);
  const navigate = useNavigate();

  const selectedTour = destinationsData.find(t => t.id === parseInt(selectedTourId));
  const totalPrice = selectedTour ? selectedTour.price * guests : 0;

  const handleBooking = (e) => {
    e.preventDefault();
    setIsBooked(true);
  };

  if (isBooked) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20 bg-gray-50">
        <div className="max-w-lg p-12 mx-4 text-center bg-white shadow-xl rounded-3xl">
          <CheckCircle className="mx-auto mb-6 text-green-500" size={80} />
          <h1 className="mb-4 text-3xl font-bold text-gray-900">Booking Successful!</h1>
          <p className="mb-8 text-gray-600">
            Thank you for booking <strong>{selectedTour.name}</strong> for {guests} person(s) on {date}. A confirmation has been sent to your email.
          </p>
          <button onClick={() => navigate('/')} className="px-8 py-3 font-bold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-5xl px-4 mx-auto">
        
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Secure Your Spot</h1>
          <p className="text-gray-600">Complete the details below to book your dream trip.</p>
        </div>

        <div className="flex flex-col overflow-hidden bg-white border border-gray-100 shadow-xl rounded-3xl md:flex-row">
          
          <div className="relative h-64 md:w-1/3 md:h-auto">
            <img 
              src={selectedTour.image} 
              alt={selectedTour.name} 
              className="absolute inset-0 object-cover w-full h-full"
            />
            <div className="absolute inset-0 flex items-end p-6 bg-gradient-to-t from-black/80 to-transparent">
              <div>
                <span className="text-sm font-bold tracking-wider text-blue-300 uppercase">{selectedTour.region}</span>
                <h2 className="text-2xl font-bold text-white">{selectedTour.name}</h2>
                <p className="text-gray-300">{selectedTour.duration}</p>
              </div>
            </div>
          </div>

          <div className="p-8 md:w-2/3 md:p-12">
            <form onSubmit={handleBooking} className="space-y-6">
              
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Select Destination</label>
                <select 
                  value={selectedTourId}
                  onChange={(e) => setSelectedTourId(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                >
                  {destinationsData.map(dest => (
                    <option key={dest.id} value={dest.id}>{dest.name} - ${dest.price}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="flex items-center block gap-2 mb-2 text-sm font-medium text-gray-700">
                    <Calendar size={18} /> Departure Date
                  </label>
                  <input 
                    type="date" required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="flex items-center block gap-2 mb-2 text-sm font-medium text-gray-700">
                    <Users size={18} /> Number of Guests
                  </label>
                  <div className="flex items-center overflow-hidden border border-gray-300 rounded-lg">
                    <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} className="px-4 py-3 text-xl font-bold text-gray-600 bg-gray-50 hover:bg-gray-100">-</button>
                    <input type="number" readOnly value={guests} className="w-full py-3 font-semibold text-center outline-none" />
                    <button type="button" onClick={() => setGuests(guests + 1)} className="px-4 py-3 text-xl font-bold text-gray-600 bg-gray-50 hover:bg-gray-100">+</button>
                  </div>
                </div>
              </div>

              <hr className="my-6 border-gray-200" />

              <div className="flex items-end justify-between p-6 border border-blue-100 bg-blue-50 rounded-xl">
                <div>
                  <p className="mb-1 text-sm font-medium text-blue-600">Total Payment</p>
                  <p className="text-sm text-gray-500">${selectedTour.price} x {guests} person(s)</p>
                </div>
                <div className="text-3xl font-bold text-blue-700">
                  ${totalPrice}
                </div>
              </div>

              <button type="submit" className="flex items-center justify-center w-full gap-2 py-4 text-lg font-bold text-white transition bg-blue-600 shadow-lg rounded-xl hover:bg-blue-700 shadow-blue-200">
                <CreditCard size={20} /> Confirm Booking
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookNow;