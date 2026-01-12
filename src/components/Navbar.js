import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Phone, 
  ChevronDown, 
  Crown,
  Sparkles,
  MessageCircle
} from 'lucide-react';

const UltraNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    {
      label: 'Properties',
      dropdown: [
        { label: 'Luxury Villas', count: 24, featured: true },
        { label: 'Penthouses', count: 18 },
        { label: 'Waterfront Estates', count: 12 },
        { label: 'Gated Communities', count: 8 },
        { label: 'Private Islands', count: 3, exclusive: true }
      ]
    },
    {
      label: 'Shortlets',
      dropdown: [
        { label: 'Executive Apartments', count: 45 },
        { label: 'Beach Houses', count: 22 },
        { label: 'Mountain Retreats', count: 15 },
        { label: 'City Lofts', count: 38 }
      ]
    },
    {
      label: 'Services',
      dropdown: [
        { label: 'Property Management' },
        { label: 'Investment Advisory' },
        { label: 'Legal Services' },
        { label: 'Concierge' }
      ]
    },
    { label: 'About' },
    { label: 'Contact' }
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          {/* Main Nav */}
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-black" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                </div>
              </div>
              <div>
                <div className="text-white text-lg font-light tracking-wider">ELITE HOMES</div>
                <div className="text-white/50 text-[10px] uppercase tracking-[0.3em]">NIGERIA</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="flex items-center gap-1 text-white/70 hover:text-white text-sm font-light transition-colors">
                    {item.label}
                    {item.dropdown && <ChevronDown className="w-4 h-4" />}
                  </button>
                  
                  {/* Mega Dropdown */}
                  <AnimatePresence>
                    {activeDropdown === item.label && item.dropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-black/90 backdrop-blur-xl border border-white/10 shadow-2xl"
                      >
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem.label}
                            href="#"
                            className="group flex items-center justify-between px-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/5 transition-all"
                          >
                            <div>
                              <div className="text-white text-sm font-light group-hover:text-amber-400 transition-colors">
                                {subItem.label}
                              </div>
                              {subItem.exclusive && (
                                <span className="text-xs text-amber-400 font-light">Exclusive</span>
                              )}
                            </div>
                            {subItem.count && (
                              <span className="text-white/30 text-xs group-hover:text-amber-400 transition-colors">
                                {subItem.count}
                              </span>
                            )}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Right Actions - Removed search, bell, and account */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-sm font-semibold hover:shadow-lg hover:shadow-amber-500/20 transition-all">
                +234 700 ELITE
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-white/70 hover:text-white transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 z-40 bg-black lg:hidden"
          >
            <div className="h-16 border-b border-white/10 flex items-center justify-between px-4">
              <div className="text-white text-lg font-light">Menu</div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-white/70 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-4 space-y-1">
              {menuItems.map((item) => (
                <div key={item.label} className="border-b border-white/5 last:border-0">
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                    className="flex items-center justify-between w-full py-4 text-white/70 hover:text-white text-lg font-light"
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown className={`w-5 h-5 transition-transform ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`} />
                    )}
                  </button>
                  
                  {item.dropdown && activeDropdown === item.label && (
                    <div className="pb-4 space-y-2">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.label}
                          href="#"
                          className="block py-2 pl-4 text-white/50 hover:text-white text-sm font-light"
                        >
                          {subItem.label}
                          {subItem.count && (
                            <span className="ml-2 text-white/30">({subItem.count})</span>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {/* Mobile Contact */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
              <button className="w-full py-3 mb-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-sm font-semibold">
                Contact Us
              </button>
              <div className="text-center text-white/50 text-sm">
                Call us: +234 700 ELITE
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Contact Button */}
      <button className="fixed bottom-8 right-8 z-40 group">
        <div className="flex items-center gap-3 px-4 py-2 mb-14 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold hover:shadow-xl hover:shadow-amber-500/30 transition-all">
          <MessageCircle className="w-5 h-5" />
          <span>Call Us</span>
        </div>
      </button>
    </>
  );
};

export default UltraNavbar;