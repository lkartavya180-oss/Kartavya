import { useState, ChangeEvent, FormEvent } from 'react';
import { Calendar, Users, Clock, Send, Cake, Smile, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CustomBooking } from '../types';

export default function PartyBooking() {
  const [formData, setFormData] = useState<CustomBooking>({
    name: '',
    phone: '',
    guests: 4,
    date: '',
    time: '',
    eventType: 'Birthday',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 2 : value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert('Please fill in the required fields to verify your reservation.');
      return;
    }

    // Direct WhatsApp booking compiler
    const partyMessage = `*🎉 APNA CAFE PARTY & TABLE BOOKING 🎉*\n` +
      `--------------------------------\n` +
      `Hi Apna Cafe! I would like to request an event booking:\n` +
      `• *Name:* ${formData.name}\n` +
      `• *Phone:* ${formData.phone}\n` +
      `• *Occasion:* ${formData.eventType}\n` +
      `• *Guests Count:* ${formData.guests} Persons\n` +
      `• *Date:* ${formData.date}\n` +
      `• *Time:* ${formData.time}\n` +
      `--------------------------------\n` +
      `*Special Notes:* ${formData.notes || 'None Specified'}\n\n` +
      `Please let me know if this slot is available! Thank you.`;

    setIsSubmitted(true);
    
    // Save locally for persistence mock
    try {
      const records = JSON.parse(localStorage.getItem('apna_bookings') || '[]');
      records.push({ ...formData, createdAt: new Date().toISOString() });
      localStorage.setItem('apna_bookings', JSON.stringify(records));
    } catch {}

    // Open WhatsApp after a brief delay
    setTimeout(() => {
      window.open(`https://wa.me/918126080003?text=${encodeURIComponent(partyMessage)}`, '_blank');
    }, 1200);
  };

  return (
    <section id="book-event" className="py-24 bg-stone-50 relative overflow-hidden">
      {/* Absolute Decorative Leaves */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[1200px] h-[300px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-brand font-bold text-xs tracking-[0.2em] text-amber-600 uppercase flex items-center justify-center">
            <Cake className="w-4 h-4 mr-1.5 text-amber-600" />
            Host with Us
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-stone-900 mt-2 tracking-tight">
            Reserve a Table or <span className="font-brand italic text-amber-800">Book Party Corner</span>
          </h2>
          <p className="font-sans text-stone-600 text-sm mt-3.5 max-w-lg mx-auto">
            Hosting a birthday or a lively kitty party? Celebrate nestled in our cozy garden setting. Let us prepare everything in advance!
          </p>
        </div>

        {/* Content Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-100 shadow-xl">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Visual Indicators */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label className="block font-sans text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Priyasheel Roy"
                      className="w-full bg-stone-50/50 border-2 border-stone-100 rounded-xl px-4 py-3 text-sm focus:border-amber-600 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block font-sans text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      WhatsApp Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 081260 80003"
                      className="w-full bg-stone-50/50 border-2 border-stone-100 rounded-xl px-4 py-3 text-sm focus:border-amber-600 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Date field */}
                  <div>
                    <label className="block font-sans text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      Select Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-stone-50/50 border-2 border-stone-100 rounded-xl pl-11 pr-4 py-3 text-sm focus:border-amber-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Time slot field */}
                  <div>
                    <label className="block font-sans text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      Preferred Time *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input
                        type="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full bg-stone-50/50 border-2 border-stone-100 rounded-xl pl-11 pr-4 py-3 text-sm focus:border-amber-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Guest Count Slider */}
                  <div>
                    <label className="block font-sans text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      Number of Guests ({formData.guests} Pax)
                    </label>
                    <div className="relative flex items-center space-x-3 bg-stone-50 border-2 border-stone-100 rounded-xl px-4 py-2.5">
                      <Users className="w-4 h-4 text-stone-400" />
                      <input
                        type="range"
                        name="guests"
                        min="1"
                        max="30"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full accent-amber-600 cursor-pointer"
                      />
                      <span className="font-brand font-extrabold text-sm text-stone-900 bg-white border px-2.5 py-0.5 rounded-lg">
                        {formData.guests}
                      </span>
                    </div>
                  </div>

                  {/* Event Type selector */}
                  <div>
                    <label className="block font-sans text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      Occasion Vibe
                    </label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full bg-stone-50/50 border-2 border-stone-100 rounded-xl px-4 py-3 text-sm focus:border-amber-600 focus:outline-none transition-colors font-sans"
                    >
                      <option value="Birthday">Birthday Bash 🎂</option>
                      <option value="Kitty Party">Lively Kitty Party 🪩</option>
                      <option value="Family Dinner">Cozy Family Dinner 🏡</option>
                      <option value="Other">Casual Hangout / Co-Work ☕</option>
                    </select>
                  </div>
                </div>

                {/* Notes/Requests */}
                <div>
                  <label className="block font-sans text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Special Menu Preferences or Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes || ''}
                    onChange={handleChange}
                    placeholder="e.g. Pre-order standard noodles and 10 Kulhad Chai, extra spicy, or window corner seat near the parrot cage..."
                    className="w-full bg-stone-50/50 border-2 border-stone-100 rounded-xl px-4 py-3 text-sm focus:border-amber-600 focus:outline-none transition-colors font-sans"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 hover:text-stone-950 font-extrabold text-sm uppercase tracking-widest rounded-xl transition-all shadow-md shadow-amber-900/10 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <span>Request Slot via WhatsApp</span>
                    <Send className="w-4 h-4" />
                  </button>
                  <p className="text-center font-sans text-[10px] text-stone-400 mt-3">
                    * Submitting will draft a formatted message and seamlessly route you to Apna Cafe support.
                  </p>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center"
              >
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Smile className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-stone-900">
                  Enquiry Drafted Successfully!
                </h3>
                <p className="font-sans text-stone-600 text-sm mt-3 max-w-md mx-auto">
                  Fantastic, <strong className="text-amber-800">{formData.name}</strong>! We are routing you to our WhatsApp line to confirm your booking coordinates. 
                </p>

                {/* Progress bar simulation */}
                <div className="max-w-xs mx-auto mt-8 bg-stone-100 h-1.5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.2, ease: 'easeInOut' }}
                    className="bg-emerald-500 h-full"
                  ></motion.div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      const partyMessage = `*🎉 APNA CAFE PARTY & TABLE BOOKING 🎉*\n` +
                        `--------------------------------\n` +
                        `Hi Apna Cafe! I would like to request an event booking:\n` +
                        `• *Name:* ${formData.name}\n` +
                        `• *Phone:* ${formData.phone}\n` +
                        `• *Occasion:* ${formData.eventType}\n` +
                        `• *Guests Count:* ${formData.guests} Persons\n` +
                        `• *Date:* ${formData.date}\n` +
                        `• *Time:* ${formData.time}\n` +
                        `--------------------------------\n` +
                        `*Special Notes:* ${formData.notes || 'None Specified'}\n\n` +
                        `Please let me know if this slot is available! Thank you.`;
                      window.open(`https://wa.me/918126080003?text=${encodeURIComponent(partyMessage)}`, '_blank');
                    }}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs shadow-md"
                  >
                    Send to WhatsApp Manually
                  </button>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 text-stone-500 hover:text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg text-xs font-semibold"
                  >
                    Make Another Booking
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
