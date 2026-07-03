import { MapPin, Phone, MessageSquare, Clock, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="find-us" className="bg-stone-950 text-stone-300 relative pt-20 pb-10 overflow-hidden border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Location Contacts + Map Embed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-900/60">
          
          {/* Col 1: Contact card details */}
          <div className="lg:col-span-5 space-y-8" id="footer-details">
            <div>
              <span className="font-brand font-bold text-xs tracking-[0.2em] text-amber-500 uppercase">
                Visit our Corner
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white mt-1">
                Reach <span className="font-brand text-amber-400 italic">Apna Cafe</span>
              </h2>
              <div className="w-12 h-1 bg-amber-500 mt-4 rounded-full"></div>
            </div>

            <div className="space-y-5">
              {/* Address */}
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center shrink-0 mr-4">
                  <MapPin className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <h4 className="font-brand font-bold text-stone-100 text-sm">Our Location</h4>
                  <p className="font-sans text-xs text-stone-400 mt-1 leading-relaxed">
                    Police Line Rd, Shikar Pur Colony, <br />
                    Devpuri-II, Bulandshahr, <br />
                    Uttar Pradesh 203001
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center shrink-0 mr-4">
                  <Clock className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h4 className="font-brand font-bold text-stone-100 text-sm">Operating Hours</h4>
                  <p className="font-sans text-xs text-stone-400 mt-1 leading-relaxed">
                    Open Daily: <strong className="text-stone-200">10:30 AM — 11:00 PM</strong> <br />
                    (Closes at 11:00 PM daily)
                  </p>
                </div>
              </div>

              {/* Contact Line */}
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center shrink-0 mr-4">
                  <Phone className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-brand font-bold text-stone-100 text-sm">Direct Enquiries</h4>
                  <p className="font-sans text-xs text-stone-400 mt-1 leading-relaxed">
                    Mobile: <a href="tel:08126080003" className="hover:text-amber-400 transition-colors underline font-medium">081260 80003</a> <br />
                    WhatsApp: <a href="https://wa.me/918126080003" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors underline font-medium">081260 80003 (Chat Active)</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick action triggers */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:08126080003"
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-bold border border-stone-800 hover:border-stone-700 flex items-center transition-all"
              >
                <Phone className="w-3.5 h-3.5 mr-2 text-amber-400" />
                Call Now
              </a>
              <a
                href="https://wa.me/918126080003?text=Hi%20Apna%20Cafe%2C%20I%20have%20a%20question%20regarding%20table%20reservation."
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-emerald-950 text-emerald-300 border border-emerald-900 hover:border-emerald-700 rounded-lg text-xs font-bold flex items-center transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-2" />
                WhatsApp Chat
              </a>
            </div>
          </div>

          {/* Col 2: High-Fidelity Maps Embed */}
          <div className="lg:col-span-7" id="footer-map-col">
            <div className="relative rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 h-80 sm:h-96 shadow-2xl">
              <iframe
                title="Apna Cafe Google Map Location"
                src="https://maps.google.com/maps?q=Apna%20Cafe%20Police%20Line%20Rd%20Shikar%20Pur%20Colony%20Devpuri-II%20Bulandshahr&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 filter grayscale invert contrast-[1.1]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>
            </div>
            <p className="font-sans text-[10px] text-stone-500 mt-2 text-right">
              * Centered on Police Line Rd, Shikar Pur Colony, Devpuri-II, Bulandshahr
            </p>
          </div>

        </div>

        {/* Brand Bottom lines & Copyright */}
        <div className="pt-10 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500">
          <div className="flex items-center space-x-1.5 mb-4 sm:mb-0">
            <span className="font-brand font-bold text-stone-300 text-sm">Apna Cafe</span>
            <span className="text-stone-700">|</span>
            <span className="font-sans text-[10px] uppercase font-semibold text-emerald-500 flex items-center">
              100% Pure Veg • अपना कैफ़े
            </span>
          </div>

          <p className="font-sans text-center sm:text-right flex items-center flex-wrap justify-center gap-1">
            © {new Date().getFullYear()} Apna Cafe. All Rights Reserved. Comfortably designed with 
            <Heart className="w-3 h-3 text-red-500 fill-red-500 mx-0.5 animate-pulse" /> 
            for Bulandshahr foodies.
          </p>

          <button
            onClick={scrollToTop}
            className="mt-4 sm:mt-0 p-2 bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white rounded-lg transition-colors border border-stone-800"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
