import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Bed,
  Bath,
  Square,
  Car,
  MapPin,
  CheckCircle,
  Phone,
  Mail,
  Share2,
  Heart,
  Calendar,
  Clock,
  Users,
  Star,
  Shield,
  ChevronRight,
  Sparkles,
  Home,
  Building,
  ArrowUpRight,
  Maximize2,
  Crown,
  Globe,
  Eye,
  Video,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Layers,
  Wind,
  Thermometer,
  Wifi,
  Droplets,
  Trees,
  Coffee
} from 'lucide-react';
import { properties } from '../data/properties';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const UltraPropertyDetails = () => {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  const [saved, setSaved] = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const property = properties.find((p) => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black pt-24 px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-amber-500/20 to-transparent border border-amber-500/30 rounded-xl flex items-center justify-center mx-auto mb-6">
            <Home className="w-10 h-10 text-amber-400" />
          </div>
          <h2 className="text-2xl font-light text-white mb-3">
            Property Not Found
          </h2>
          <p className="text-white/60 text-sm mb-8 max-w-sm font-light">
            The luxury property you're looking for doesn't exist or has been removed from our exclusive portfolio.
          </p>
          <Link 
            to="/"
            className="group inline-flex items-center gap-2 px-8 py-3 bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-500 overflow-hidden relative"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Collections
            <div className="absolute inset-0 bg-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);

  const badgeColor = property.isPremium 
    ? 'bg-gradient-to-r from-amber-500 to-amber-600'
    : property.type === 'shortlet'
    ? 'bg-gradient-to-r from-blue-500 to-blue-600'
    : property.category === 'sale'
    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600'
    : 'bg-gradient-to-r from-blue-400 to-blue-500';

  const propertyTabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'features', label: 'Features' },
    { id: 'location', label: 'Location' },
    { id: 'neighborhood', label: 'Neighborhood' },
    { id: 'tour', label: 'Virtual Tour' }
  ];

  const amenities = [
    { icon: <Wifi className="w-5 h-5" />, label: 'High-Speed Internet' },
    { icon: <Wind className="w-5 h-5" />, label: 'Central Air Conditioning' },
    { icon: <Thermometer className="w-5 h-5" />, label: 'Heating System' },
    { icon: <Droplets className="w-5 h-5" />, label: 'Swimming Pool' },
    { icon: <Trees className="w-5 h-5" />, label: 'Garden & Landscape' },
    { icon: <Coffee className="w-5 h-5" />, label: 'Gourmet Kitchen' }
  ];

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm0 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm0-50c0-5.523-4.477-10-10-10s-10 4.477-10 10 4.477 10 10 10 10-4.477 10-10zm0-50c0-5.523-4.477-10-10-10s-10 4.477-10 10 4.477 10 10 10 10-4.477 10-10zM0 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
        {/* Back Button & Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-light transition-all"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Collections
          </Link>
          
          <div className="flex items-center gap-2 text-xs text-white/50 font-light">
            <Link to="/" className="hover:text-white transition-colors">Benson Properties</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/" className="hover:text-white transition-colors">Properties</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white">Property Details</span>
          </div>
        </div>

        {/* Property Header - Glass Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-black/50 backdrop-blur-xl rounded-xl border border-white/10 p-6 lg:p-8"
        >
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-4 py-2 rounded-lg text-xs font-light text-white ${badgeColor}`}>
                  {property.type === 'shortlet' ? 'Shortlet' : 
                   property.category === 'sale' ? 'For Sale' : 'For Rent'}
                </span>
                {property.isPremium && (
                  <span className="px-4 py-2 rounded-lg text-xs font-light bg-amber-500/20 text-amber-400 border border-amber-500/30 inline-flex items-center gap-2">
                    <Crown className="w-3 h-3" />
                    Premium Collection
                  </span>
                )}
                <span className="px-4 py-2 rounded-lg text-xs font-light bg-white/5 text-white/70 border border-white/10">
                  {property.status}
                </span>
              </div>

              <div>
                <h1 className="text-3xl lg:text-4xl font-light text-white mb-3 tracking-tight leading-tight">
                  {property.title}
                </h1>
                <div className="flex items-center text-white/60 text-sm font-light">
                  <MapPin className="w-4 h-4 mr-2 text-amber-400" />
                  {property.location}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-4">
              <div className="text-right">
                <div className="text-3xl font-light text-amber-400 mb-1">
                  {formatPrice(property.price)}
                  {property.pricePeriod && (
                    <span className="text-lg font-light text-white/60">/{property.pricePeriod}</span>
                  )}
                </div>
                {property.minimumStay && (
                  <div className="text-white/50 text-sm font-light">
                    Minimum stay: {property.minimumStay}
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSaved(!saved)}
                  className={`group p-3 rounded-xl backdrop-blur-sm border transition-all duration-500 ${
                    saved 
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-400' 
                      : 'bg-white/5 border-white/10 text-white/70 hover:border-amber-500/50 hover:bg-amber-500/10'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''} group-hover:scale-110 transition-transform`} />
                </button>
                <button className="group p-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-white/70 hover:border-amber-500/50 hover:bg-amber-500/10 transition-all duration-500">
                  <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
                <button className="group p-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-white/70 hover:border-amber-500/50 hover:bg-amber-500/10 transition-all duration-500">
                  <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Gallery */}
          <div className="lg:col-span-2 space-y-8">
            {/* Main Image Gallery */}
            <div className="relative">
              <Swiper
                modules={[EffectFade, Navigation, Pagination, Thumbs]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                navigation={{
                  nextEl: '.swiper-button-next',
                  prevEl: '.swiper-button-prev',
                }}
                pagination={{ 
                  clickable: true,
                  renderBullet: (index, className) => {
                    return `<span class="${className} bg-white/70 hover:bg-amber-400"></span>`;
                  }
                }}
                thumbs={{ swiper: thumbsSwiper }}
                className="rounded-xl overflow-hidden"
              >
                {property.images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <div className="relative aspect-[4/3]">
                      <img
                        src={img}
                        alt={`Property view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Custom Navigation */}
              <div className="swiper-button-prev !left-4 !w-12 !h-12 !bg-black/50 !backdrop-blur-sm !border !border-white/10 !rounded-xl !text-white hover:!border-amber-500/50 hover:!bg-black/70 transition-all">
                <ChevronLeft className="w-5 h-5" />
              </div>
              <div className="swiper-button-next !right-4 !w-12 !h-12 !bg-black/50 !backdrop-blur-sm !border !border-white/10 !rounded-xl !text-white hover:!border-amber-500/50 hover:!bg-black/70 transition-all">
                <ChevronRightIcon className="w-5 h-5" />
              </div>

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-lg border border-white/10">
                <span className="text-white text-sm font-light">
                  <span className="text-amber-400">{activeImage + 1}</span>
                  <span className="text-white/50"> / {property.images.length}</span>
                </span>
              </div>

              {/* Virtual Tour Badge */}
              <div className="absolute top-4 left-4">
                <button className="group flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-lg border border-white/10 hover:border-amber-500/50 hover:bg-black/70 transition-all">
                  <Video className="w-4 h-4 text-white/70 group-hover:text-amber-400" />
                  <span className="text-white text-sm font-light">Virtual Tour</span>
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={12}
              slidesPerView={4}
              watchSlidesProgress={true}
              className="!pb-2"
            >
              {property.images.map((img, index) => (
                <SwiperSlide key={index} className="!w-24 !h-20">
                  <button
                    onClick={() => setActiveImage(index)}
                    className={`relative w-full h-full rounded-lg overflow-hidden border transition-all duration-300 ${
                      activeImage === index 
                        ? 'border-amber-500 ring-2 ring-amber-500/30' 
                        : 'border-white/10 hover:border-amber-500/30'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {activeImage === index && (
                      <div className="absolute inset-0 bg-amber-500/20" />
                    )}
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Property Tabs */}
            <div className="bg-black/50 backdrop-blur-xl rounded-xl border border-white/10">
              {/* Tab Navigation */}
              <div className="flex overflow-x-auto border-b border-white/10">
                {propertyTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 min-w-0 px-6 py-4 text-sm font-light transition-all ${
                      activeTab === tab.id
                        ? 'text-amber-400 border-b-2 border-amber-500'
                        : 'text-white/70 hover:text-white border-b-2 border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-6 lg:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-light text-white mb-4">Property Overview</h3>
                        <p className="text-white/70 text-sm leading-relaxed font-light">
                          {property.description}
                        </p>
                        
                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/10">
                          <div className="text-center p-4 rounded-lg bg-white/5">
                            <div className="text-2xl font-light text-amber-400 mb-1">{property.bedrooms}</div>
                            <div className="text-white/50 text-xs uppercase tracking-wider">Bedrooms</div>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-white/5">
                            <div className="text-2xl font-light text-amber-400 mb-1">{property.bathrooms}</div>
                            <div className="text-white/50 text-xs uppercase tracking-wider">Bathrooms</div>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-white/5">
                            <div className="text-2xl font-light text-amber-400 mb-1">{property.squareFeet.toLocaleString()}</div>
                            <div className="text-white/50 text-xs uppercase tracking-wider">Square Feet</div>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-white/5">
                            <div className="text-2xl font-light text-amber-400 mb-1">{property.parking}</div>
                            <div className="text-white/50 text-xs uppercase tracking-wider">Parking</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Features Tab */}
                    {activeTab === 'features' && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-light text-white">Features & Amenities</h3>
                          <button
                            onClick={() => setShowAllFeatures(!showAllFeatures)}
                            className="text-sm text-amber-400 hover:text-amber-300 font-light flex items-center gap-2"
                          >
                            {showAllFeatures ? 'Show Less' : 'Show All'}
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {(showAllFeatures ? property.features : property.features.slice(0, 8)).map((feature, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 rounded-lg border border-white/10 hover:border-amber-500/30 hover:bg-white/5 transition-all group">
                              <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                              <span className="text-white/70 text-sm font-light group-hover:text-white">{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* Additional Amenities */}
                        <div className="pt-6 border-t border-white/10">
                          <h4 className="text-lg font-light text-white mb-4">Additional Amenities</h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {amenities.map((amenity, index) => (
                              <div key={index} className="flex items-center gap-3 p-3 rounded-lg border border-white/10 hover:border-amber-500/30 transition-all">
                                <div className="text-amber-400">{amenity.icon}</div>
                                <span className="text-white/70 text-sm font-light">{amenity.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Location Tab */}
                    {activeTab === 'location' && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-light text-white">Location Details</h3>
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-amber-400 mt-1 flex-shrink-0" />
                            <div>
                              <div className="text-white font-light mb-1">{property.location}</div>
                              <div className="text-white/60 text-sm font-light">
                                Prime location with easy access to major highways, international schools, and luxury shopping districts.
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                            <div className="space-y-2">
                              <div className="text-white/70 text-sm font-light">Distance to Airport</div>
                              <div className="text-white font-light">45 minutes</div>
                            </div>
                            <div className="space-y-2">
                              <div className="text-white/70 text-sm font-light">Nearest Hospital</div>
                              <div className="text-white font-light">15 minutes</div>
                            </div>
                            <div className="space-y-2">
                              <div className="text-white/70 text-sm font-light">Shopping Malls</div>
                              <div className="text-white font-light">3 within 5km radius</div>
                            </div>
                            <div className="space-y-2">
                              <div className="text-white/70 text-sm font-light">International Schools</div>
                              <div className="text-white font-light">4 within 10km radius</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Neighborhood Tab */}
                    {activeTab === 'neighborhood' && property.neighborhood && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-light text-white">Neighborhood</h3>
                        <p className="text-white/70 text-sm leading-relaxed font-light">
                          {property.neighborhood}
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                          <div className="space-y-3">
                            <h4 className="text-white font-light">Local Attractions</h4>
                            <ul className="space-y-2">
                              {['Luxury Shopping Mall', 'Fine Dining Restaurants', 'Golf Club', 'Private Beach'].map((item, index) => (
                                <li key={index} className="flex items-center gap-2 text-white/60 text-sm font-light">
                                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="space-y-3">
                            <h4 className="text-white font-light">Security Features</h4>
                            <ul className="space-y-2">
                              {['24/7 Security Patrol', 'Gated Community', 'CCTV Surveillance', 'Access Control'].map((item, index) => (
                                <li key={index} className="flex items-center gap-2 text-white/60 text-sm font-light">
                                  <Shield className="w-4 h-4 text-amber-400" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-black/50 backdrop-blur-xl rounded-xl border border-white/10 p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-amber-500/20 border border-amber-500/30">
                  <Users className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-light text-white">Property Specialist</h3>
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <img
                    src={property.agent.photo}
                    alt={property.agent.name}
                    className="w-16 h-16 rounded-xl object-cover border-2 border-amber-500/30"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-black" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white text-lg font-light mb-1">{property.agent.name}</h4>
                  <p className="text-white/50 text-xs font-light mb-2">Senior Property Consultant</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-400 fill-current" />
                      ))}
                    </div>
                    <span className="text-white/60 text-xs">4.9 (42 reviews)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="group/btn flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-sm font-semibold py-3 rounded-xl hover:shadow-xl hover:shadow-amber-500/20 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Call Specialist
                  <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="flex items-center justify-center gap-2 border border-amber-500 text-amber-400 py-3 rounded-xl text-sm font-light hover:bg-amber-500/10 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Send Message
                </a>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-3 text-sm text-white/60 font-light">
                  <Phone className="w-4 h-4 text-amber-400" />
                  {property.agent.phone}
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60 font-light">
                  <Mail className="w-4 h-4 text-amber-400" />
                  {property.agent.email}
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60 font-light">
                  <Clock className="w-4 h-4 text-amber-400" />
                  Available 24/7 for VIP clients
                </div>
              </div>
            </motion.div>

            {/* Schedule Tour */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 rounded-xl border border-amber-500/30 p-6"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 rounded-lg bg-amber-500/20 border border-amber-500/30">
                  <Calendar className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-white font-light mb-1">Schedule Private Viewing</h3>
                  <p className="text-white/60 text-sm font-light">
                    Experience this luxury property with a personalized tour
                  </p>
                </div>
              </div>
              
              <button className="group/btn w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black text-sm font-semibold py-3 rounded-xl hover:shadow-xl hover:shadow-amber-500/20 transition-all">
                <Calendar className="w-4 h-4 inline mr-2" />
                Book Private Viewing
                <ChevronRight className="w-4 h-4 inline ml-2 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </motion.div>

            {/* Property Specifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-black/50 backdrop-blur-xl rounded-xl border border-white/10 p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                  <Layers className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-light text-white">Specifications</h3>
              </div>
              
              <div className="space-y-4">
                {property.yearBuilt && (
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm font-light">Year Built</span>
                    <span className="text-white text-sm font-light">{property.yearBuilt}</span>
                  </div>
                )}
                
                {property.deposit && (
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm font-light">Security Deposit</span>
                    <span className="text-white text-sm font-light">{formatPrice(property.deposit)}</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm font-light">Property Type</span>
                  <span className="text-white text-sm font-light">{property.propertyType || 'Luxury Residential'}</span>
                </div>
                
                {property.petsAllowed !== undefined && (
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm font-light">Pets Allowed</span>
                    <span className={`text-sm font-light ${property.petsAllowed ? 'text-amber-400' : 'text-white/60'}`}>
                      {property.petsAllowed ? 'Yes' : 'No'}
                    </span>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm font-light">Floor Levels</span>
                  <span className="text-white text-sm font-light">{property.floors || '2'}</span>
                </div>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-black/50 backdrop-blur-xl rounded-xl border border-white/10 p-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <Shield className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-light">Verified Property</p>
                    <p className="text-white/50 text-xs font-light">All documentation verified</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <Globe className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-light">Prime Location</p>
                    <p className="text-white/50 text-xs font-light">Premium neighborhood</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40">
        <div className="flex items-center gap-4 bg-black/80 backdrop-blur-xl rounded-full border border-white/10 px-6 py-3 shadow-2xl">
          <div className="text-white">
            <div className="text-sm font-light">Interested in this property?</div>
            <div className="text-amber-400 text-lg font-light">{formatPrice(property.price)}</div>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-2 border border-amber-500 text-amber-400 rounded-full text-sm font-light hover:bg-amber-500/10 transition-colors">
              Save
            </button>
            <button className="px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-black rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-amber-500/20 transition-all">
              Enquire Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UltraPropertyDetails;