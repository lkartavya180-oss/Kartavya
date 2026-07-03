import { Star, Quote, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { Review } from '../types';

export default function Testimonials() {
  const reviews: Review[] = [
    {
      id: 'rev-1',
      name: 'Rohan Deshmukh',
      role: 'Local Guide • Bulandshahr Diner',
      reviewText: 'Such a cozy spot! I loved the atmosphere and the comfortable seating. Great place to sit down with a book or chat with a friend. Absolute peace.',
      rating: 5,
      date: 'April 2026'
    },
    {
      id: 'rev-2',
      name: 'Priyanka Sharma',
      role: 'Regular Visitor',
      reviewText: 'Best service, best atmosphere... Good place for dinner with friends and family. The staff is extremely humble and serves food remarkably fast.',
      rating: 5,
      date: 'May 2026'
    },
    {
      id: 'rev-3',
      name: 'Anand Verma',
      role: 'Food Enthusiast',
      reviewText: 'Diners love the delicious food, especially the noodles and kulhad chai, all at reasonable prices. The unique garden atmosphere with live parrots is just therapeutic!',
      rating: 5,
      date: 'June 2026'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-stone-900 text-white relative overflow-hidden">
      {/* Decorative Blur Backlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-emerald-700/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-brand font-bold text-xs tracking-[0.2em] text-amber-500 uppercase flex items-center justify-center">
            <Heart className="w-3.5 h-3.5 mr-1.5 fill-amber-500 text-amber-500 animate-pulse" />
            Loved By Locals
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white mt-2 tracking-tight">
            What Our Patrons Say
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-stone-950/60 backdrop-blur border border-stone-800 p-8 rounded-2xl flex flex-col justify-between hover:border-amber-500/30 transition-all group relative hover:-translate-y-1"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-stone-800/60 stroke-[1.5] group-hover:text-amber-500/10 transition-colors" />

              <div>
                {/* Stars */}
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-sans text-stone-300 text-sm leading-relaxed mb-6 italic">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-stone-800/80 pt-5 flex items-center justify-between">
                <div>
                  <h4 className="font-brand font-bold text-stone-100 text-sm">{rev.name}</h4>
                  <p className="font-sans text-[11px] text-stone-400 mt-0.5">{rev.role}</p>
                </div>
                <span className="font-sans text-[10px] text-stone-500 font-semibold uppercase tracking-wider">{rev.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fun Highlight Metric line */}
        <div className="mt-16 text-center border-t border-stone-800/60 pt-10 max-w-2xl mx-auto">
          <p className="font-sans text-xs sm:text-sm text-stone-400">
            Dine-in or celebrate, our community rates Apna Cafe <strong className="text-amber-400">4.8+ Stars</strong> on popular guides for exceptional Indian hospitality and value!
          </p>
        </div>

      </div>
    </section>
  );
}
