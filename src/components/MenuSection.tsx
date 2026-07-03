import { useState, useMemo } from 'react';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menu';
import { MenuItem, CartItem } from '../types';
import { 
  Plus, 
  Minus, 
  ShoppingBag, 
  X, 
  Coffee, 
  Soup, 
  Utensils, 
  IceCream, 
  ChefHat, 
  Flame, 
  MessageSquare, 
  Printer, 
  Sparkles,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('best-sellers');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showOrderPanel, setShowOrderPanel] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>('');

  // Dynamically map icons
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-4 h-4" />;
      case 'Coffee': return <Coffee className="w-4 h-4" />;
      case 'Soup': return <Soup className="w-4 h-4" />;
      case 'ChefHat': return <ChefHat className="w-4 h-4" />;
      case 'Utensils': return <Utensils className="w-4 h-4" />;
      case 'IceCream': return <IceCream className="w-4 h-4" />;
      default: return <Utensils className="w-4 h-4" />;
    }
  };

  // Filter items based on active category and search filter
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (item.nativeName && item.nativeName.includes(searchQuery)) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (selectedCategory === 'best-sellers') {
        return item.isBestSeller && matchesSearch;
      }
      return item.category === selectedCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart operations
  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((c) => 
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prevCart, { menuItem: item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.menuItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prevCart.map((c) => 
          c.menuItem.id === itemId ? { ...c, quantity: c.quantity - 1 } : c
        );
      }
      return prevCart.filter((c) => c.menuItem.id !== itemId);
    });
  };

  const clearCart = () => setCart([]);

  const totalBill = useMemo(() => {
    return cart.reduce((total, item) => total + item.menuItem.price * item.quantity, 0);
  }, [cart]);

  const totalCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  // Compile and format WhatsApp order message
  const handleSendWhatsAppOrder = () => {
    if (cart.length === 0) return;
    
    let message = `*☕ APNA CAFE DIGITAL ORDER ENQUIRY ☕*\n`;
    message += `--------------------------------\n`;
    if (customerName.trim()) {
      message += `*Customer Name:* ${customerName.trim()}\n`;
    }
    message += `*Dining Vibe:* Casual Garden\n`;
    message += `--------------------------------\n`;
    
    cart.forEach((item) => {
      message += `• *${item.quantity} x ${item.menuItem.name}* (${item.menuItem.nativeName || ''}) - ₹${item.menuItem.price * item.quantity}\n`;
    });
    
    message += `--------------------------------\n`;
    message += `*Estimated Subtotal:* ₹${totalBill}\n`;
    message += `*Notes:* Please prepare fresh and send confirmation.\n\n`;
    message += `_Sent via Apna Cafe Web Assistant_`;

    window.open(`https://wa.me/918126080003?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Simulated browser trigger to print menu elegantly
  const handlePrintMenu = () => {
    window.print();
  };

  return (
    <section id="menu" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <span className="font-brand font-bold text-xs tracking-[0.2em] text-emerald-600 uppercase flex items-center">
              Our Fresh Veg Offerings
              <span className="ml-2 w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-stone-900 mt-2 tracking-tight">
              Explore Our <span className="font-brand italic text-amber-700">Digital Menu</span>
            </h2>
            <p className="font-sans text-stone-500 text-sm mt-3 max-w-xl">
              Freshly cooked separate pure-veg kitchen goodies. Highly praised for delicious Hakka Noodles, Soya Chaap, and organic earthen Kulhad tea.
            </p>
          </div>

          {/* Action Tools */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto mt-6 md:mt-0">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food, chai..."
                className="w-full pl-10 pr-4 py-2 border-2 border-stone-100 rounded-xl focus:border-amber-600 focus:outline-none text-sm transition-colors bg-stone-50/50"
              />
            </div>

            {/* Print Menu Action */}
            <button
              onClick={handlePrintMenu}
              className="w-full sm:w-auto flex items-center justify-center bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold px-4 py-2.5 rounded-xl transition-all border border-stone-200"
            >
              <Printer className="w-3.5 h-3.5 mr-2" />
              Print / Save Menu
            </button>
          </div>
        </div>

        {/* Categories Tab Swiper */}
        <div className="flex overflow-x-auto pb-4 mb-10 -mx-4 px-4 scrollbar-hide gap-2" id="category-tabs">
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 shrink-0 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border-2 ${
                  isActive
                    ? 'bg-stone-900 border-stone-900 text-white shadow-md'
                    : 'bg-stone-50 border-stone-100 text-stone-600 hover:bg-amber-50 hover:border-amber-150'
                }`}
              >
                {getCategoryIcon(category.iconName)}
                <span>{category.name}</span>
                {category.hindiName && (
                  <span className={`text-[9px] font-medium opacity-60 ${isActive ? 'text-amber-400 font-bold' : 'text-stone-400'}`}>
                    • {category.hindiName}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Menu Cards List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8" id="menu-items-grid">
          <AnimatePresence mode="wait">
            {filteredMenuItems.length > 0 ? (
              filteredMenuItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-stone-50/50 rounded-2xl p-4 sm:p-5 border border-stone-100 shadow-sm hover:shadow-md hover:border-amber-600/20 transition-all flex flex-col sm:flex-row gap-5 relative group"
                >
                  {/* Bestseller Indicator Badge */}
                  {item.isBestSeller && (
                    <span className="absolute top-3 left-3 z-10 bg-amber-600 text-white font-brand font-extrabold text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-full flex items-center shadow-md">
                      <Sparkles className="w-3 h-3 mr-1" /> Best Seller
                    </span>
                  )}

                  {/* Standard Pure Veg Green Circle Badge inside card */}
                  <span className="absolute top-3 right-3 z-10 w-6 h-6 bg-white rounded-full flex items-center justify-center border border-stone-200">
                    <span className="w-3 h-3 border border-emerald-600 rounded-sm flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                    </span>
                  </span>

                  {/* Food item Image */}
                  <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden shrink-0 bg-stone-100 border border-stone-200">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80'}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Item Copy Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-brand font-black text-base sm:text-lg text-stone-900 group-hover:text-amber-800 transition-colors">
                          {item.name}
                        </h3>
                      </div>
                      {item.nativeName && (
                        <p className="font-brand italic font-semibold text-xs text-amber-700 mt-0.5">
                          {item.nativeName}
                        </p>
                      )}
                      <p className="font-sans text-xs text-stone-500 mt-2 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      {/* Price Tag */}
                      <span className="font-brand font-extrabold text-lg text-stone-950">
                        ₹{item.price}
                      </span>

                      {/* Dynamic Cart Interaction Button */}
                      {cart.find((c) => c.menuItem.id === item.id) ? (
                        <div className="flex items-center space-x-2 bg-amber-500 rounded-lg p-1 text-stone-950">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1 hover:bg-amber-400 rounded transition-colors active:scale-95"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-brand font-extrabold text-xs px-2">
                            {cart.find((c) => c.menuItem.id === item.id)?.quantity}
                          </span>
                          <button
                            onClick={() => addToCart(item)}
                            className="p-1 hover:bg-amber-400 rounded transition-colors active:scale-95"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(item)}
                          className="flex items-center justify-center bg-stone-900 hover:bg-amber-600 text-white hover:text-white font-bold text-xs py-2 px-3.5 rounded-lg transition-colors duration-200"
                        >
                          <Plus className="w-3 h-3 mr-1" /> Add to Order
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-24 bg-stone-50 border border-dashed rounded-2xl">
                <p className="font-sans font-medium text-stone-400">No delicious dishes match your search.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('best-sellers'); }} 
                  className="mt-3 px-4 py-1.5 bg-amber-500 text-stone-900 rounded-lg text-xs font-bold"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Sticky Floating Shopping Bag Badge (Activated when cart has items) */}
        {totalCount > 0 && !showOrderPanel && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={() => setShowOrderPanel(true)}
            className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-full p-4 shadow-2xl flex items-center space-x-2 border border-amber-400 hover:scale-[1.05] transition-transform active:scale-95 cursor-pointer"
            id="floating-cart-btn"
          >
            <div className="relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-2.5 -right-2 bg-emerald-500 text-white border-2 border-stone-950 rounded-full w-5 h-5 text-[9px] font-bold flex items-center justify-center">
                {totalCount}
              </span>
            </div>
            <span className="font-brand font-extrabold text-sm tracking-wide hidden sm:inline-block">
              My Order • ₹{totalBill}
            </span>
          </motion.button>
        )}

        {/* Live Order Builder Side Drawer Drawer */}
        <AnimatePresence>
          {showOrderPanel && (
            <div className="fixed inset-0 z-50 overflow-hidden" id="order-drawer-backdrop">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowOrderPanel(false)}></div>

              <div className="absolute inset-y-0 right-0 max-w-full flex">
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-stone-200"
                >
                  {/* Header */}
                  <div className="p-5 border-b border-stone-100 bg-stone-900 text-white flex justify-between items-center">
                    <div className="flex items-center space-x-2.5">
                      <ShoppingBag className="w-5 h-5 text-amber-400" />
                      <div>
                        <h3 className="font-brand font-extrabold text-lg">My Plate</h3>
                        <p className="font-sans text-[10px] text-stone-400">Order Estimator & WhatsApp Compiler</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowOrderPanel(false)}
                      className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Body Items List */}
                  <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {cart.length > 0 ? (
                      <>
                        {/* Name Input */}
                        <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-3 mb-6">
                          <label className="block text-stone-700 text-xs font-semibold uppercase tracking-wider mb-2">
                            Enter Your Name (Optional)
                          </label>
                          <input
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="e.g. Rahul Sharma"
                            className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-600"
                          />
                        </div>

                        {/* Cart List */}
                        <div className="space-y-3.5">
                          <p className="text-stone-400 text-[10px] uppercase font-bold tracking-wider">Selected Delicacies</p>
                          {cart.map((item) => (
                            <div
                              key={item.menuItem.id}
                              className="flex items-center justify-between py-2 border-b border-stone-100"
                            >
                              <div className="flex-1 pr-4">
                                <h4 className="font-brand font-bold text-sm text-stone-900">{item.menuItem.name}</h4>
                                <p className="font-brand text-xs text-amber-700 italic font-semibold">{item.menuItem.nativeName}</p>
                                <p className="font-sans text-xs text-stone-500 mt-0.5">₹{item.menuItem.price} each</p>
                              </div>

                              <div className="flex items-center space-x-2 shrink-0">
                                <button
                                  onClick={() => removeFromCart(item.menuItem.id)}
                                  className="w-7 h-7 bg-stone-100 rounded-lg flex items-center justify-center hover:bg-stone-200"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="font-brand font-bold text-sm w-5 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => addToCart(item.menuItem)}
                                  className="w-7 h-7 bg-stone-100 rounded-lg flex items-center justify-center hover:bg-stone-200"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center">
                        <ShoppingBag className="w-12 h-12 text-stone-300 stroke-[1.5]" />
                        <h4 className="font-brand font-bold text-stone-700 mt-4 text-base">Your plate is currently empty</h4>
                        <p className="font-sans text-xs text-stone-400 mt-1 max-w-xs">
                          Go select from signature veg Hakka Noodles, Saffron Kulhad tea, and more to compile your estimate bill.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Summary & Sticky Footer */}
                  {cart.length > 0 && (
                    <div className="p-5 border-t border-stone-100 bg-stone-50">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="font-sans text-sm text-stone-500 font-semibold">Total Items:</span>
                        <span className="font-brand font-black text-sm text-stone-900">{totalCount} items</span>
                      </div>
                      <div className="flex justify-between items-center mb-5 pt-3 border-t border-stone-200/50">
                        <span className="font-brand font-bold text-lg text-stone-900">Estimated Total:</span>
                        <span className="font-brand font-black text-2xl text-amber-700">₹{totalBill}</span>
                      </div>

                      <div className="space-y-2.5">
                        {/* Send order to WhatsApp */}
                        <button
                          onClick={handleSendWhatsAppOrder}
                          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl font-bold flex items-center justify-center transition-colors shadow-md shadow-emerald-950/10 cursor-pointer active:scale-98"
                        >
                          <MessageSquare className="w-4.5 h-4.5 mr-2" />
                          Send Order & Chat on WhatsApp
                        </button>
                        <button
                          onClick={clearCart}
                          className="w-full text-center text-stone-400 hover:text-stone-600 text-xs py-1 hover:underline transition-all"
                        >
                          Clear Selection
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
