import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight, Crown, Sparkles, MapPin, Building, Home, Search, X, ChevronDown } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const UltraHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const heroSlides = [
    {
      id: 1,
      type: 'video',
      src: 'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-villa-exterior-49407-large.mp4',
      title: 'THE PENINSULA ESTATES',
      subtitle: 'LAGOS | VICTORIA ISLAND',
      description: 'Oceanfront penthouse with 360° views and private helipad'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=3000&q=80',
      title: 'CLUBHOUSE RESIDENCES',
      subtitle: 'ABUJA | ASOKORO',
      description: 'Gated community with championship golf course and private club'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=3000&q=80',
      title: 'LAKESIDE VILLAS',
      subtitle: 'LAGOS | LEKKI',
      description: 'Waterfront villas with private docks and infinity pools'
    }
  ];

  const locations = [
    { name: 'Victoria Island', properties: 24, avgPrice: '$4.2M' },
    { name: 'Ikoyi', properties: 18, avgPrice: '$3.8M' },
    { name: 'Asokoro', properties: 15, avgPrice: '$3.5M' },
    { name: 'Banana Island', properties: 8, avgPrice: '$8.5M' },
    { name: 'Eko Atlantic', properties: 12, avgPrice: '$5.7M' }
  ];

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/5 via-transparent to-amber-900/5" />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Hero Slider */}
      <div className="relative h-screen">
        <Swiper
          modules={[EffectFade, Autoplay, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          speed={1000}
          onSlideChange={(swiper) => setCurrentSlide(swiper.activeIndex)}
          className="h-full"
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-full">
                {slide.type === 'video' ? (
                  <>
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                      onLoadedData={() => setVideoLoaded(true)}
                    >
                      <source src={slide.src} type="video/mp4" />
                    </video>
                    {!videoLoaded && (
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-amber-900 animate-pulse" />
                    )}
                  </>
                ) : (
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${slide.image})` }}
                  />
                )}
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
                
                {/* Slide Content */}
                <div className="relative h-full flex items-end pb-20 md:pb-32 px-4 md:px-8 lg:px-12">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="max-w-6xl mx-auto w-full"
                  >
                    {/* Property Badge */}
                    <div className="inline-flex items-center gap-3 mb-6">
                      <div className="h-px w-12 bg-amber-500" />
                      <span className="text-amber-500 text-sm font-light tracking-[0.5em] uppercase">
                        Exclusive Listing
                      </span>
                      <div className="h-px w-12 bg-amber-500" />
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-4 leading-tight">
                      {slide.title}
                    </h1>
                    
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-2 text-amber-300">
                        <MapPin className="w-5 h-5" />
                        <span className="text-lg font-light">{slide.subtitle}</span>
                      </div>
                      <div className="h-4 w-px bg-white/30" />
                      <div className="text-white/70 font-light">
                        {slide.description}
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mt-8">
                      <div className="text-3xl md:text-4xl font-light text-white">
                        From <span className="font-bold text-amber-400">$12.5M</span>
                      </div>
                      <button className="group relative px-8 py-4 bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-500 overflow-hidden">
                        <span className="relative z-10 flex items-center gap-3">
                          Schedule Private Viewing
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Slide Indicator */}
        <div className="absolute bottom-8 right-8 z-10">
          <div className="flex items-center gap-6">
            <div className="text-white text-sm">
              <span className="text-2xl font-light">{String(currentSlide + 1).padStart(2, '0')}</span>
              <span className="mx-2">/</span>
              <span className="text-white/50">{String(heroSlides.length).padStart(2, '0')}</span>
            </div>
            <div className="h-px w-12 bg-white/30" />
          </div>
        </div>
      </div>

      {/* Location Selection Panel */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-lg font-light mb-2 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-400" />
                Exclusive Locations
              </h3>
              <p className="text-white/60 text-sm">Prime real estate in Nigeria's most prestigious districts</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 w-full lg:w-auto">
              {locations.map((loc) => (
                <div
                  key={loc.name}
                  className="group p-4 border border-white/10 hover:border-amber-500/50 hover:bg-white/5 transition-all duration-300 cursor-pointer"
                >
                  <div className="text-white font-light mb-1">{loc.name}</div>
                  <div className="text-amber-400 text-sm">{loc.properties} Properties</div>
                  <div className="text-white/50 text-xs mt-1">Avg. {loc.avgPrice}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          >
            <div className="max-w-4xl w-full">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-light text-white">Search Elite Properties</h2>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-2 text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by location, property type, or keyword"
                  className="w-full bg-transparent border-0 border-b-2 border-white/20 text-white text-2xl font-light py-4 focus:outline-none focus:border-amber-500 placeholder:text-white/30"
                  autoFocus
                />
                <Search className="absolute right-0 top-1/2 transform -translate-y-1/2 text-white/50 w-6 h-6" />
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                {['Luxury Villas', 'Penthouses', 'Waterfront', 'Gated Community', 'Smart Homes', 'Private Islands'].map((type) => (
                  <button
                    key={type}
                    className="text-left p-4 border border-white/10 hover:border-amber-500/50 hover:bg-white/5 transition-all duration-300"
                  >
                    <div className="text-white font-light">{type}</div>
                    <div className="text-white/50 text-sm mt-1">Browse properties</div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Search Trigger */}
    </div>
  );
};

export default UltraHero;