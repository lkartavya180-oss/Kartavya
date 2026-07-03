import { ArrowRight, MapPin, Sparkles, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import heroBg from '../assets/images/hero_bg_1780921208997.png';

export default function Hero() {
  const isCurrentlyOpen = () => {
    try {
      const now = new Date();
      // Since local time is around 12:19 PM, let's assume standard opening of 10:30 AM to 11:00 PM
      const hours = now.getHours();
      const mins = now.getMinutes();
      const currentDecimal = hours + mins / 60;
      return currentDecimal >= 10.5 && currentDecimal <= 23;
    } catch {
      return true; // Fallback
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-stone-950"
    >
      {/* Background Image with Rich Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Apna Cafe Ambience"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.35]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-stone-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/70 via-transparent to-stone-950/70"></div>
      </div>

      {/* Decorative Warm Backlight Glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-10 pb-16">
        {/* Operating Status Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-stone-900/80 border border-stone-800 backdrop-blur px-3.5 py-1.5 rounded-full mb-8 shadow-inner"
        >
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isCurrentlyOpen() ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isCurrentlyOpen() ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
          </span>
          <span className="font-sans text-xs font-semibold tracking-wide text-stone-300">
            {isCurrentlyOpen() ? (
              <>We are Open • Closes at 11:00 PM</>
            ) : (
              <>We are currently closed • Opens at 10:30 AM</>
            )}
          </span>
          <span className="text-stone-600">|</span>
          <span className="font-sans text-xs font-medium text-amber-400 flex items-center">
            <Clock className="w-3.5 h-3.5 mr-1" /> ₹200–400 Avg Cost
          </span>
        </motion.div>

        {/* Brand Display Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-3"
        >
          <span className="font-brand font-medium text-xs tracking-[0.3em] text-amber-500 uppercase block mb-3">
            Pure Veg Garden Restaurant & Cafe
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl leading-tight tracking-tight relative mb-4">
            Welcome to <span className="text-amber-400 font-brand">Apna Cafe</span>
            <span className="block font-brand text-2xl sm:text-4xl text-stone-300 font-semibold mt-2 font-hindi leading-snug">
              अपना कैफ़े
            </span>
          </h1>
        </motion.div>

        {/* Secondary Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto font-sans text-stone-300 text-base sm:text-lg md:text-xl leading-relaxed mb-10"
        >
          Experience Bulandshahr's premium cozy dining retreat. Savor stellar pure veg delicacies, highly-praised <span className="text-amber-400 font-semibold">signature Noodles</span>, and hot <span className="text-amber-400 font-semibold">Kulhad Chai</span> nestled inside a unique garden atmosphere filled with green plants, <span className="text-emerald-400 font-semibold">live singing parrots</span>, and a glowing fish aquarium.
        </motion.p>

        {/* Action Button Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl shadow-lg shadow-amber-900/20 flex items-center justify-center transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer group"
          >
            Explore Digital Menu
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Apna+Cafe+Police+Line+Rd+Shikar+Pur+Colony+Devpuri-II+Bulandshahr"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-stone-900 hover:bg-stone-850 text-white border border-stone-800 hover:border-stone-700 font-bold rounded-xl flex items-center justify-center transition-all duration-200"
          >
            <MapPin className="w-4 h-4 mr-2 text-rose-500" />
            Directions on Maps
          </a>
        </motion.div>

        {/* Feature Grid Banner tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-stone-900"
        >
          {[
            { title: 'Garden Sanctuary', desc: 'Lush Green plants', icon: '🌲' },
            { title: 'Live Parrots', desc: 'Natural melodies', icon: '🦜' },
            { title: 'Fish Aquarium', desc: 'Glowing beauty', icon: '🐠' },
            { title: '100% Pure Veg', desc: 'Absolute hygiene', icon: '🟢' },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-stone-900/45 backdrop-blur-sm border border-stone-900 rounded-xl p-3 text-left hover:border-stone-800/80 transition-colors"
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <h3 className="font-brand font-bold text-sm text-stone-100">{item.title}</h3>
              <p className="font-sans text-xs text-stone-400 mt-0.5">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Wave bottom decoration */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[50px] text-[#fdfcf7]"
          fill="currentColor"
        >
          <path d="M0,60 C150,110 350,10 500,60 C650,110 850,10 1000,60 C1150,110 1300,60 1350,60 L1350,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
