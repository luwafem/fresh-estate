import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { properties } from '../data/properties';
import UltraPropertyCard from './PropertyCard';
import { 
  ChevronRight, 
  Sparkles, 
  Filter, 
  Grid, 
  List, 
  MapPin,
  Crown,
  Building,
  Home,
  X,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

const UltraTabbedProperties = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [gridView, setGridView] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([500000, 5000000]);
  const [selectedLocations, setSelectedLocations] = useState([]);

  const locations = ['Victoria Island', 'Ikoyi', 'Banana Island', 'Asokoro', 'Lekki', 'Eko Atlantic'];

  const filteredProperties = properties.filter((property) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'properties') return property.type === 'property';
    if (activeTab === 'shortlets') return property.type === 'shortlet';
    if (activeTab === 'premium') return property.isPremium === true;
    return true;
  });

  const tabs = [
    { 
      id: 'all', 
      label: 'All Properties', 
      count: properties.length,
      icon: <Grid className="w-4 h-4" />
    },
    {
      id: 'premium',
      label: 'Premium Collection',
      count: properties.filter((p) => p.isPremium === true).length,
      icon: <Crown className="w-4 h-4" />
    },
    {
      id: 'properties',
      label: 'Residential',
      count: properties.filter((p) => p.type === 'property').length,
      icon: <Home className="w-4 h-4" />
    },
    {
      id: 'shortlets',
      label: 'Short-Lets',
      count: properties.filter((p) => p.type === 'shortlet').length,
      icon: <Building className="w-4 h-4" />
    }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section className="relative bg-black py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Decorative Element */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500" />
            <div className="px-4 py-2 border border-amber-500/30 rounded-full">
              <span className="text-amber-400 text-sm font-light tracking-[0.3em] uppercase">
                Exclusive Portfolio
              </span>
            </div>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500" />
          </div>

          {/* Main Title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Curated Properties
            <span className="block mt-2 text-amber-400">Across Nigeria</span>
          </h2>

          <p className="text-white/60 text-lg max-w-3xl mx-auto font-light leading-relaxed">
            Hand-selected luxury residences, premium short-lets, and exclusive investment properties in Nigeria's most prestigious locations.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-light text-amber-400 mb-2">{properties.length}</div>
              <div className="text-white/50 text-sm uppercase tracking-wider">Total Properties</div>
            </div>
            <div className="h-12 w-px bg-white/10 hidden sm:block" />
            <div className="text-center">
              <div className="text-3xl font-light text-amber-400 mb-2">
                {properties.filter(p => p.isPremium).length}
              </div>
              <div className="text-white/50 text-sm uppercase tracking-wider">Premium Listings</div>
            </div>
            <div className="h-12 w-px bg-white/10 hidden sm:block" />
            <div className="text-center">
              <div className="text-3xl font-light text-amber-400 mb-2">15+</div>
              <div className="text-white/50 text-sm uppercase tracking-wider">Years Experience</div>
            </div>
          </div>
        </motion.div>

        {/* Filters & Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="sticky top-24 z-30 mb-12"
        >
          <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              {/* Tabs */}
              <div className="flex-1 overflow-x-auto">
                <div className="flex items-center gap-2">
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`group flex items-center gap-3 px-6 py-3 rounded-lg border transition-all duration-300 whitespace-nowrap ${
                          isActive
                            ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                            : 'border-white/10 text-white/70 hover:border-amber-500/30 hover:text-white'
                        }`}
                      >
                        <span className={`transition-colors ${isActive ? 'text-amber-400' : 'text-white/50 group-hover:text-white'}`}>
                          {tab.icon}
                        </span>
                        <span className="text-sm font-light">{tab.label}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          isActive
                            ? 'bg-amber-500/30 text-amber-300'
                            : 'bg-white/5 text-white/40 group-hover:bg-white/10'
                        }`}>
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* View Controls */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all ${
                    showFilters
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                      : 'border-white/10 text-white/70 hover:border-amber-500/30 hover:text-white'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  <span className="text-sm font-light">Filters</span>
                </button>

                <div className="flex items-center border border-white/10 rounded-lg">
                  <button
                    onClick={() => setGridView(true)}
                    className={`p-2.5 border-r border-white/10 transition-colors ${
                      gridView ? 'bg-amber-500/20 text-amber-400' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setGridView(false)}
                    className={`p-2.5 transition-colors ${
                      !gridView ? 'bg-amber-500/20 text-amber-400' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Advanced Filters Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 pt-6 border-t border-white/10 overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Price Range */}
                    <div>
                      <h4 className="text-white text-sm font-light mb-4 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-amber-400" />
                        Price Range
                      </h4>
                      <div className="space-y-4">
                        <div className="relative pt-1">
                          <input
                            type="range"
                            min="100000"
                            max="10000000"
                            step="100000"
                            value={priceRange[0]}
                            onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-400"
                          />
                          <input
                            type="range"
                            min="100000"
                            max="10000000"
                            step="100000"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-400"
                          />
                        </div>
                        <div className="flex justify-between text-white/50 text-sm">
                          <span>{formatPrice(priceRange[0])}</span>
                          <span>{formatPrice(priceRange[1])}</span>
                        </div>
                      </div>
                    </div>

                    {/* Locations */}
                    <div>
                      <h4 className="text-white text-sm font-light mb-4 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-amber-400" />
                        Locations
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {locations.map((location) => (
                          <button
                            key={location}
                            onClick={() => {
                              if (selectedLocations.includes(location)) {
                                setSelectedLocations(selectedLocations.filter(l => l !== location));
                              } else {
                                setSelectedLocations([...selectedLocations, location]);
                              }
                            }}
                            className={`text-left p-2 rounded border transition-all ${
                              selectedLocations.includes(location)
                                ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                                : 'border-white/10 text-white/50 hover:border-amber-500/30 hover:text-white'
                            }`}
                          >
                            <span className="text-sm font-light">{location}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Property Type */}
                    <div>
                      <h4 className="text-white text-sm font-light mb-4">Property Type</h4>
                      <div className="space-y-2">
                        {['Villa', 'Penthouse', 'Apartment', 'Townhouse', 'Mansion'].map((type) => (
                          <label key={type} className="flex items-center gap-3 text-white/70 hover:text-white cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 bg-transparent border-white/20 rounded" />
                            <span className="text-sm font-light">{type}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-white/10">
                    <button
                      onClick={() => {
                        setPriceRange([500000, 5000000]);
                        setSelectedLocations([]);
                      }}
                      className="px-6 py-2.5 border border-white/10 text-white/70 hover:border-white/20 hover:text-white transition-colors text-sm font-light"
                    >
                      Clear All
                    </button>
                    <button
                      onClick={() => setShowFilters(false)}
                      className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold hover:shadow-lg hover:shadow-amber-500/20 transition-all"
                    >
                      Apply Filters
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Properties Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${gridView}`}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`${gridView ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'space-y-6'} gap-6`}
          >
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                layout
                className={gridView ? '' : 'max-w-6xl mx-auto'}
              >
                <UltraPropertyCard property={property} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredProperties.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <div className="relative inline-block mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-amber-400/10 to-transparent border border-amber-500/30 rounded-full flex items-center justify-center">
                <Crown className="w-12 h-12 text-amber-400/50" />
              </div>
              <div className="absolute -top-2 -right-2">
                <Sparkles className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            
            <h3 className="text-2xl font-light text-white mb-4">No Properties Found</h3>
            <p className="text-white/60 max-w-md mx-auto mb-8 font-light">
              We couldn't find properties matching your current filters. Try adjusting your search criteria or browse our full collection.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setActiveTab('all');
                  setPriceRange([500000, 5000000]);
                  setSelectedLocations([]);
                  setShowFilters(false);
                }}
                className="px-8 py-3 border border-amber-500 text-amber-400 hover:bg-amber-500/10 transition-all"
              >
                Reset Filters
              </button>
              <button
                onClick={() => setActiveTab('all')}
                className="px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold hover:shadow-lg hover:shadow-amber-500/20 transition-all flex items-center gap-2"
              >
                View All Properties
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Load More / View All */}
        {filteredProperties.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-20 pt-12 border-t border-white/10"
          >
            <div className="max-w-2xl mx-auto">
              <h4 className="text-white text-xl font-light mb-4">
                Explore More Exclusive Properties
              </h4>
              <p className="text-white/50 mb-8 font-light">
                Showing {filteredProperties.length} of {properties.length} curated properties
              </p>
              
              <button className="group relative px-12 py-4 bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-500 overflow-hidden">
                <span className="relative z-10 flex items-center gap-3 text-sm font-light">
                  Load More Properties
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-4 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
    </section>
  );
};

export default UltraTabbedProperties;