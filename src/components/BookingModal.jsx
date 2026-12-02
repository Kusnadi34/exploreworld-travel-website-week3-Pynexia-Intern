import React, { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';

const BookingModal = ({ isOpen, onClose, selectedDest }) => {
  const [participants, setParticipants] = useState(1);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setParticipants(1);
      setName("");
      setDate("");
      setIsSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen || !selectedDest) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const totalPrice = selectedDest.price * participants;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden duration-200 bg-white shadow-2xl rounded-2xl animate-in fade-in zoom-in">
        
        <div className="flex items-center justify-between p-4 text-white bg-blue-600">
          <h3 className="text-lg font-bold">Booking Form</h3>
          <button onClick={onClose} className="p-1 transition rounded-md hover:bg-blue-700">
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {isSubmitted ? (
            <div className="py-8 text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 text-green-600 bg-green-100 rounded-full">
                <CheckCircle size={32} />
              </div>
              <h4 className="mb-2 text-xl font-bold text-gray-800">Booking Successful!</h4>
              <p className="mb-6 text-gray-500">Thank you {name}, your ticket to {selectedDest.name} is being processed.</p>
              <button onClick={onClose} className="w-full px-6 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3 mb-4 border border-gray-100 rounded-lg bg-gray-50">
                <p className="text-sm text-gray-500">Selected Destination:</p>
                <p className="font-bold text-gray-800">{selectedDest.name} ({selectedDest.duration})</p>
                <p className="font-semibold text-blue-600">${selectedDest.price} / person</p>
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Departure Date</label>
                <input 
                  type="date" 
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Number of Participants</label>
                <div className="flex items-center gap-4">
                  <button type="button" onClick={() => setParticipants(Math.max(1, participants - 1))} className="flex items-center justify-center w-10 h-10 text-xl font-bold text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">-</button>
                  <span className="w-8 text-lg font-semibold text-center">{participants}</span>
                  <button type="button" onClick={() => setParticipants(participants + 1)} className="flex items-center justify-center w-10 h-10 text-xl font-bold text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">+</button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-200">
                <span className="font-medium text-gray-600">Total Price:</span>
                <span className="text-2xl font-bold text-blue-600">${totalPrice}</span>
              </div>

              <button type="submit" className="w-full py-3 font-bold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">
                Confirm Order
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;