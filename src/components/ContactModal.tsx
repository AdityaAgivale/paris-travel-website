import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    tourType: 'hidden-gems',
    travelers: '2',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div
        id="explore-tours-modal"
        className="relative w-full max-w-lg bg-neutral-950 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl text-white"
      >
        <button
          id="btn-close-tours-modal"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <CheckCircle2 className="w-16 h-16 text-[#0066FF] mb-4 animate-bounce" />
            <h3 className="text-2xl font-medium text-white mb-2">Request Confirmed!</h3>
            <p className="text-white/70 text-sm max-w-sm">
              Our Paris travel curator will send your personalized itinerary and tour options shortly.
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
                Curated Travel
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight mt-1">
                Explore Paris Tours
              </h2>
              <p className="text-white/70 text-sm mt-1">
                Tell us your travel style and let our local experts design your memorable journey.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-white/80 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Charlotte Dubois"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF] transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-white/80 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="charlotte@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/80 mb-1">Travelers</label>
                  <select
                    value={formData.travelers}
                    onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                    className="w-full bg-neutral-900 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#0066FF] transition"
                  >
                    <option value="1">Solo Traveler (1)</option>
                    <option value="2">Couple / Pair (2)</option>
                    <option value="3-5">Small Group (3-5)</option>
                    <option value="6+">Private Party (6+)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/80 mb-1">Experience Type</label>
                <select
                  value={formData.tourType}
                  onChange={(e) => setFormData({ ...formData, tourType: e.target.value })}
                  className="w-full bg-neutral-900 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#0066FF] transition"
                >
                  <option value="hidden-gems">Hidden Cafés & Bohemian Montmartre</option>
                  <option value="landmarks">VIP Louvre, Eiffel & Seine By Night</option>
                  <option value="gastronomy">Parisian Culinary & Wine Walking Tour</option>
                  <option value="custom">Fully Tailored VIP Concierge Journey</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/80 mb-1">Special Wishes / Dates</label>
                <textarea
                  rows={2}
                  placeholder="Dates of travel or specific places you dream to see..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#0066FF] transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-white text-black hover:bg-neutral-200 font-medium py-3 rounded-full flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
              >
                <span>Request Curated Paris Tour</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
