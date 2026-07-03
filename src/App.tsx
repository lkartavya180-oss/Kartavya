import Navbar from './components/Navbar';
import AiAssistant from './components/AiAssistant';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import MenuSection from './components/MenuSection';
import Testimonials from './components/Testimonials';
import PartyBooking from './components/PartyBooking';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden antialiased selection:bg-amber-500 selection:text-stone-900" id="apna-cafe-app">
      {/* 1. Header / Responsive Sticky Navbar */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main className="flex-1 pt-24">
        {/* 1.5. Live AI Assistant (Very top, large assistant) */}
        <AiAssistant />

        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Unique Ambience, Animals & Service Highlights Section */}
        <Highlights />

        {/* 4. Digital Interactive Menu Section with WhatsApp Order Builder */}
        <MenuSection />

        {/* 5. Authentic Reviews / Testimonials Section */}
        <Testimonials />

        {/* 6. Reservation Event Booking Builder Form */}
        <PartyBooking />
      </main>

      {/* 7. Footer containing embedded Google Maps & contacts */}
      <Footer />
    </div>
  );
}
