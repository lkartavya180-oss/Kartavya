import { ShieldCheck, Flame, BookOpen, Star, Users, Award } from 'lucide-react';
import { motion } from 'motion/react';
import gardenAmbience from '../assets/images/garden_ambience_1780921259309.png';

export default function Highlights() {
  return (
    <section id="vibes" className="py-24 bg-stone-50 border-y border-stone-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-brand font-bold text-xs tracking-[0.2em] text-amber-600 uppercase">
            Step Into Bliss
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-stone-900 mt-2 tracking-tight">
            The Unique Magic of <span className="font-brand italic font-semibold text-amber-800">Apna Cafe</span>
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          <p className="font-sans text-stone-600 mt-5 text-base sm:text-lg">
            We are more than just a veggie restaurant. Our cozy garden space is crafted to give you a peaceful, joyful escape from the daily rush.
          </p>
        </div>

        {/* Feature Split Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left: Custom Image Frame */}
          <div className="lg:col-span-5 relative" id="highlights-img-container">
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-600 to-emerald-600 rounded-2xl opacity-10 blur-xl pointer-events-none"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              <img
                src={gardenAmbience}
                alt="Lovely Garden Ambience"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-white">
                <span className="bg-emerald-500 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full">
                  Lively & peaceful
                </span>
                <p className="font-display text-lg font-bold mt-1.5">Our Real Cozy Garden Corner</p>
              </div>
            </div>
            {/* Double Border Offset Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-dashed border-amber-600/30 rounded-2xl -z-10 pointer-events-none"></div>
          </div>

          {/* Right: Feature Cards */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* CARD 1: Ambience */}
            <motion.div
              whileHover={{ x: 5 }}
              className="bg-white rounded-2xl p-6 shadow-md shadow-stone-200/50 border border-stone-100 flex flex-col sm:flex-row gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
                <span className="text-2xl">🦜</span>
              </div>
              <div>
                <h3 className="font-brand font-bold text-lg text-stone-900">
                  Singing Garden Parrots & Aquatic Magic
                </h3>
                <p className="font-sans text-sm text-stone-600 mt-2 leading-relaxed">
                  Dine beside our beautiful freshwater aquarium glowing with colorful exotic fish, while live, cheerful friendly parrots fill the plants with natural, soothing birdsong.
                </p>
              </div>
            </motion.div>

            {/* CARD 2: Perfect for Events */}
            <motion.div
              whileHover={{ x: 5 }}
              className="bg-white rounded-2xl p-6 shadow-md shadow-stone-200/50 border border-stone-100 flex flex-col sm:flex-row gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-brand font-bold text-lg text-stone-900">
                  Host Birthdays & Intimate Kitty Parties
                </h3>
                <p className="font-sans text-sm text-stone-600 mt-2 leading-relaxed">
                  Our spacious comfortable seating configuration, vibrant warm lights, and stunning visual backdrop make us Bulandshahr’s premier spot for family dinners, kitty parties, or personal celebrations.
                </p>
              </div>
            </motion.div>

            {/* CARD 3: Exceptional Service */}
            <motion.div
              whileHover={{ x: 5 }}
              className="bg-white rounded-2xl p-6 shadow-md shadow-stone-200/50 border border-stone-100 flex flex-col sm:flex-row gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-brand font-bold text-lg text-stone-900">
                  Superfast Service & Attentive Humble Staff
                </h3>
                <p className="font-sans text-sm text-stone-600 mt-2 leading-relaxed">
                  We take pride in our rapid-fire kitchen turnaround and deeply respectful, humble floor attendants. We make sure every dish lands piping hot and with a smiling greeting.
                </p>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Dynamic Bento Block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="bg-gradient-to-br from-emerald-900 to-teal-850 p-8 rounded-2xl text-white flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-850 flex items-center justify-center text-xl mb-4">🟢</div>
              <h4 className="font-brand font-bold text-lg">100% Veg-Only Guarantee</h4>
              <p className="font-sans text-stone-300 text-xs mt-2 leading-relaxed">
                We maintain separate storage, dry pantries, and zero-contamination cooking spaces. Your trust is sacred, keeping our standards completely vegetarian with maximum purity.
              </p>
            </div>
            <span className="font-brand font-semibold text-[10px] tracking-wider uppercase mt-6 text-emerald-300">Absolute Kitchen Purity</span>
          </div>

          <div className="bg-gradient-to-br from-amber-900 to-stone-900 p-8 rounded-2xl text-white flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-amber-850 flex items-center justify-center text-xl mb-4">☕</div>
              <h4 className="font-brand font-bold text-lg">Celebrated Kulhad Chai</h4>
              <p className="font-sans text-stone-300 text-xs mt-2 leading-relaxed">
                Simmered slowly in raw milk and whole ginger spices, our tea is famous. Served in single-use natural baked earth clay cups (kulhad) for nostalgic organic flavor.
              </p>
            </div>
            <span className="font-brand font-semibold text-[10px] tracking-wider uppercase mt-6 text-amber-300">Authentic Clay Taste</span>
          </div>

          <div className="bg-gradient-to-br from-stone-900 to-neutral-900 p-8 rounded-2xl text-white flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-stone-800 flex items-center justify-center text-xl mb-4">📖</div>
              <h4 className="font-brand font-bold text-lg">Peaceful Book Snuggle</h4>
              <p className="font-sans text-stone-300 text-xs mt-2 leading-relaxed">
                Love peace and quiet? Pull up a cozy soft chair in our foliage corners, select a good book, and lose yourself in absolute, quiet solitude with coffee of your choice.
              </p>
            </div>
            <span className="font-brand font-semibold text-[10px] tracking-wider uppercase mt-6 text-stone-400">Your Co-Working Retreat</span>
          </div>
        </div>

      </div>
    </section>
  );
}
