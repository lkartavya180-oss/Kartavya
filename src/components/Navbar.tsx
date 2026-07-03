import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Ask AI', href: '#ai-assistant' },
    { name: 'Our Vibes', href: '#vibes' },
    { name: 'Menu & Order', href: '#menu' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Book Event', href: '#book-event' },
    { name: 'Find Us', href: '#find-us' },
  ];

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hello Apna Cafe! I would like to order some delicious food or reserve a table.");
    window.open(`https://wa.me/918126080003?text=${message}`, '_blank');
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-stone-900/90 backdrop-blur-md border-b border-amber-800/20 shadow-lg py-3'
          : 'bg-gradient-to-b from-stone-950/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <a href="#home" className="flex items-center space-x-3 group" id="nav-logo">
            <div className="relative">
              {/* Green pure veg indicator style circle logo */}
              <div className="w-10 h-10 border-2 border-emerald-500 rounded-sm flex items-center justify-center bg-stone-900 shadow-md">
                <div className="w-4 h-4 bg-emerald-500 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-brand font-extrabold text-2xl tracking-wide text-white group-hover:text-amber-400 transition-colors">
                Apna Cafe
              </span>
              <span className="font-sans text-[10px] text-emerald-400 font-semibold tracking-widest uppercase flex items-center">
                100% Pure Veg • अपना कैफ़े
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8" id="desktop-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-medium text-stone-200 hover:text-amber-400 transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-amber-400 hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-4" id="desktop-actions">
            <a
              href="tel:08126080003"
              className="flex items-center text-stone-300 hover:text-white text-sm font-medium transition-colors border border-stone-700 hover:border-stone-500 px-3 py-1.5 rounded-lg"
              id="cta-call"
            >
              <Phone className="w-4 h-4 mr-2 text-amber-500" />
              Call us
            </a>
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-4 py-2 rounded-lg shadow-md transition-all duration-200 transform hover:scale-[1.02] bg-gradient-to-r from-emerald-600 to-teal-600 hover:shadow-emerald-900/30 active:scale-[0.98]"
              id="cta-whatsapp"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              WhatsApp Help
            </button>
          </div>

          {/* Mobile Menu Burger Toggle */}
          <div className="flex md:hidden" id="mobile-toggle-btn">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-300 hover:text-white focus:outline-none p-1.5 rounded-lg bg-stone-900/30 border border-stone-800"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[65px] bg-stone-950/95 backdrop-blur-lg border-b border-amber-900/30 shadow-2xl transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[450px] opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
        }`}
        id="mobile-drawer"
      >
        <div className="px-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block font-sans text-base font-medium text-stone-300 hover:text-amber-400 py-2 border-b border-stone-900"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <a
              href="tel:08126080003"
              className="flex items-center justify-center text-stone-300 border border-stone-800 hover:border-stone-700 bg-stone-900 px-4 py-2.5 rounded-lg font-medium text-sm w-full"
            >
              <Phone className="w-4 h-4 mr-2 text-amber-500" />
              Call Apna Cafe
            </a>
            <button
              onClick={() => {
                handleWhatsAppClick();
                setIsOpen(false);
              }}
              className="flex items-center justify-center bg-emerald-600 text-white px-4 py-2.5 rounded-lg font-semibold text-sm w-full hover:bg-emerald-500 transition-colors"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Order on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
