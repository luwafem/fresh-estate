import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Maximize2, 
  Heart, 
  Share2, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Car, 
  ChevronRight,
  Crown,
  Sparkles,
  Eye,
  ZoomIn
} from 'lucide-react';
import { Link } from 'react-router-dom';

const UltraPropertyCard = ({ property }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const galleryImages = property.images || [
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1613977257360-8db5f846a0f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative bg-black border border-white/10 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Premium Badge */}
      <div className="absolute top-4 left-4 z-20">
        <div className="flex items-center gap-2 px-4 py-2 bg-black/80 backdrop-blur-sm border border-amber-500/30">
          <Crown className="w-4 h-4 text-amber-400" />
          <span className="text-amber-400 text-xs font-light uppercase tracking-wider">
            Elite Collection
          </span>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {galleryImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: index === currentImage ? 1 : 0,
              scale: index === currentImage ? 1 : 1.1
            }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img
              src={img}
              alt={`Property view ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        {/* Image Navigation */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImage 
                  ? 'bg-amber-400 w-6' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`p-2.5 backdrop-blur-sm border transition-all duration-300 ${
              isSaved
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                : 'bg-black/30 border-white/20 text-white/70 hover:bg-black/50 hover:border-amber-500/50 hover:text-amber-400'
            }`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button className="p-2.5 backdrop-blur-sm bg-black/30 border border-white/20 text-white/70 hover:bg-black/50 hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-2.5 backdrop-blur-sm bg-black/30 border border-white/20 text-white/70 hover:bg-black/50 hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300">
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>

        {/* Quick View Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-black/60 flex items-center justify-center"
        >
          <div className="text-center">
            <ZoomIn className="w-12 h-12 text-white/80 mx-auto mb-4" />
            <span className="text-white text-sm font-light tracking-wider">QUICK VIEW</span>
          </div>
        </motion.div>
      </div>

      {/* Property Details */}
      <div className="p-6">
        {/* Location & Status */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span className="text-white/70 text-sm font-light">{property.location}</span>
          </div>
          <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-light border border-green-500/30">
            Available
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-light text-white mb-2 group-hover:text-amber-300 transition-colors duration-300">
          {property.title}
        </h3>

        {/* Description */}
        <p className="text-white/50 text-sm font-light mb-6 leading-relaxed">
          {property.description}
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-4 gap-4 py-6 border-t border-white/10 mb-6">
          <div className="text-center">
            <Bed className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="text-white text-lg font-light">{property.bedrooms}</div>
            <div className="text-white/50 text-xs uppercase tracking-wider">Beds</div>
          </div>
          <div className="text-center">
            <Bath className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="text-white text-lg font-light">{property.bathrooms}</div>
            <div className="text-white/50 text-xs uppercase tracking-wider">Baths</div>
          </div>
          <div className="text-center">
            <Square className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="text-white text-lg font-light">{property.squareFeet.toLocaleString()}</div>
            <div className="text-white/50 text-xs uppercase tracking-wider">Sq Ft</div>
          </div>
          <div className="text-center">
            <Car className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="text-white text-lg font-light">{property.parking}</div>
            <div className="text-white/50 text-xs uppercase tracking-wider">Garage</div>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-light text-amber-400 mb-1">
              {formatPrice(property.price)}
            </div>
            <div className="text-white/50 text-sm font-light">
              {property.pricePeriod && `/ ${property.pricePeriod}`}
            </div>
          </div>
          
          <Link
            to={`/property/${property.id}`}
            className="group/btn relative px-6 py-3 bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2 text-sm font-light">
              Explore
              <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-amber-500 transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
          </Link>
        </div>
      </div>

      {/* Hover Effect Glow */}
      <div className="absolute inset-0 border border-white/0 group-hover:border-amber-500/30 transition-all duration-500 pointer-events-none" />
      <div className="absolute inset-0 shadow-[0_0_60px_-15px_rgba(245,158,11,0.3)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
};

export default UltraPropertyCard;