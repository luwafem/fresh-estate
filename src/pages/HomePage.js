import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Award, 
  TrendingUp,
  Home,
  Users,
  Clock,
  ChevronRight,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Phone,
  MapPin,
  Building,
  Globe,
  Crown,
  MessageCircle,
  Star,
  Target,
  Zap,
  Lock,
  Briefcase
} from 'lucide-react';
import UltraHero from '../components/Hero';
import UltraTabbedProperties from '../components/TabbedProperties';
import { companyInfo } from '../data/properties';

const UltraHomePage = () => {
  const services = [
    {
      title: 'Elite Property Sales',
      description: 'Exclusive residential and commercial properties for discerning clients across Nigeria',
      icon: <TrendingUp className="w-8 h-8" />,
      gradient: 'from-amber-500 to-amber-600',
      features: ['Luxury Villas', 'Penthouses', 'Commercial Spaces', 'Land Investments']
    },
    {
      title: 'Premium Shortlets',
      description: 'Curated luxury accommodations for short and extended stays in prime locations',
      icon: <Home className="w-8 h-8" />,
      gradient: 'from-blue-500 to-blue-600',
      features: ['Executive Apartments', 'Beach Houses', 'Serviced Lofts', 'Mountain Retreats']
    },
    {
      title: 'Property Management',
      description: 'Comprehensive management services for luxury property owners',
      icon: <Shield className="w-8 h-8" />,
      gradient: 'from-emerald-500 to-emerald-600',
      features: ['Maintenance', 'Tenant Screening', 'Revenue Management', 'Concierge Services']
    },
    {
      title: 'Investment Advisory',
      description: 'Strategic real estate investment guidance and portfolio management',
      icon: <Briefcase className="w-8 h-8" />,
      gradient: 'from-purple-500 to-purple-600',
      features: ['Market Analysis', 'Portfolio Strategy', 'Risk Assessment', 'ROI Optimization']
    }
  ];

  const benefits = [
    { icon: <Lock className="w-5 h-5" />, text: 'Secure Transactions', description: 'Bank-level security for all transactions' },
    { icon: <Target className="w-5 h-5" />, text: 'Premium Locations', description: 'Exclusive properties in prime areas' },
    { icon: <Zap className="w-5 h-5" />, text: 'Rapid Response', description: '24/7 dedicated support team' },
    { icon: <Star className="w-5 h-5" />, text: 'Verified Properties', description: 'Thoroughly vetted listings' },
    { icon: <Globe className="w-5 h-5" />, text: 'Nationwide Coverage', description: 'Properties across Nigeria' },
    { icon: <Award className="w-5 h-5" />, text: '15+ Years Experience', description: 'Trusted industry expertise' }
  ];

  const achievements = [
    { value: '500+', label: 'Luxury Properties', icon: <Building className="w-5 h-5" /> },
    { value: '98%', label: 'Client Satisfaction', icon: <Users className="w-5 h-5" /> },
    { value: '24/7', label: 'Support Available', icon: <Clock className="w-5 h-5" /> },
    { value: '15+', label: 'Years Excellence', icon: <Award className="w-5 h-5" /> }
  ];

  return (
    <div className="bg-black"> {/* Main container with black background */}
      <UltraHero />

      {/* Achievements Section */}
      <section className="relative bg-black py-20 overflow-hidden">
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

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500" />
              <div className="px-4 py-2 border border-amber-500/30 rounded-full">
                <span className="text-amber-400 text-sm font-light tracking-[0.3em] uppercase">
                  Excellence in Numbers
                </span>
              </div>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500" />
            </div>

            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Trusted by Nigeria's
              <span className="block mt-2 text-amber-400">Most Discerning Clients</span>
            </h2>

            <p className="text-white/60 text-lg max-w-3xl mx-auto font-light">
              With over 15 years of excellence, we've established ourselves as Nigeria's premier luxury real estate partner.
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl p-8 hover:border-amber-500/50 hover:bg-black/70 transition-all duration-500 h-full">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${index === 0 ? 'from-amber-500/20 to-amber-500/5' : index === 1 ? 'from-blue-500/20 to-blue-500/5' : index === 2 ? 'from-emerald-500/20 to-emerald-500/5' : 'from-purple-500/20 to-purple-500/5'}`}>
                      <div className={`${index === 0 ? 'text-amber-400' : index === 1 ? 'text-blue-400' : index === 2 ? 'text-emerald-400' : 'text-purple-400'}`}>
                        {achievement.icon}
                      </div>
                    </div>
                    <Sparkles className="w-5 h-5 text-white/20 group-hover:text-amber-400/50 transition-colors" />
                  </div>
                  
                  <div className="text-4xl font-light text-white mb-2">{achievement.value}</div>
                  <div className="text-white/70 text-sm font-light">{achievement.label}</div>
                  
                  <div className="h-px w-full bg-white/10 mt-6 group-hover:bg-amber-500/30 transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Listings */}
      <UltraTabbedProperties />

      {/* Services Section */}
      <section className="relative bg-black py-24 overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500" />
              <div className="px-4 py-2 border border-amber-500/30 rounded-full">
                <span className="text-amber-400 text-sm font-light tracking-[0.3em] uppercase">
                  Our Expertise
                </span>
              </div>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500" />
            </div>

            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Comprehensive Luxury
              <span className="block mt-2 text-amber-400">Real Estate Solutions</span>
            </h2>

            <p className="text-white/60 text-lg max-w-3xl mx-auto font-light">
              End-to-end services designed for Nigeria's most exclusive properties and discerning clients.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl p-8 hover:border-amber-500/50 hover:bg-black/70 transition-all duration-500 h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${service.gradient}`}>
                      {service.icon}
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-amber-400 group-hover:translate-x-2 transition-all" />
                  </div>
                  
                  <h3 className="text-2xl font-light text-white mb-4">{service.title}</h3>
                  <p className="text-white/60 text-sm mb-6 font-light leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-white/5 text-white/70 text-xs font-light rounded-lg border border-white/10 hover:border-amber-500/30 hover:text-amber-400 transition-all cursor-pointer"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <button className="group/btn inline-flex items-center gap-2 text-amber-400 text-sm font-light hover:gap-3 transition-all">
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-2" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Benefits Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <div className="lg:col-span-1">
                <h3 className="text-2xl font-light text-white mb-4">Why Choose Elite Homes</h3>
                <p className="text-white/60 text-sm font-light">
                  Experience the difference of working with Nigeria's premier luxury real estate partner.
                </p>
              </div>
              
              <div className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {benefits.map((benefit, index) => (
                    <div
                      key={benefit.text}
                      className="group p-4 rounded-xl border border-white/10 hover:border-amber-500/30 hover:bg-white/5 transition-all duration-300"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-500/5">
                          <div className="text-amber-400">{benefit.icon}</div>
                        </div>
                        <span className="text-white text-sm font-light">{benefit.text}</span>
                      </div>
                      <p className="text-white/50 text-xs font-light">{benefit.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5">
                  <Crown className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <div className="text-white text-sm font-light">Ready to experience premium service?</div>
                  <div className="text-white/50 text-xs">Schedule your private consultation</div>
                </div>
              </div>
              
              <button className="group/btn relative px-8 py-3 bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-500 overflow-hidden">
                <span className="relative z-10 flex items-center gap-2 text-sm font-light">
                  Book Consultation
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-2" />
                </span>
                <div className="absolute inset-0 bg-amber-500 transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-black py-24 overflow-hidden">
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

        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500" />
              <div className="px-4 py-2 border border-amber-500/30 rounded-full">
                <span className="text-amber-400 text-sm font-light tracking-[0.3em] uppercase">
                  Begin Your Journey
                </span>
              </div>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500" />
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-8">
              Discover Your
              <span className="block mt-4 text-amber-400">Dream Property</span>
            </h2>
            
            <p className="text-white/70 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Connect with our expert team for personalized guidance through Nigeria's luxury real estate landscape.
            </p>
            
            {/* Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              <div className="group p-6 bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl hover:border-amber-500/50 transition-all">
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 mb-4">
                    <Phone className="w-8 h-8 text-amber-400" />
                  </div>
                  <h4 className="text-white text-lg font-light mb-2">Call Us</h4>
                  <p className="text-white/50 text-sm mb-4 font-light">
                    Speak directly with our luxury property specialists
                  </p>
                  <div className="text-amber-400 text-lg font-light">{companyInfo.contact.phone}</div>
                </div>
              </div>
              
              <div className="group p-6 bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl hover:border-amber-500/50 transition-all">
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 mb-4">
                    <MessageCircle className="w-8 h-8 text-blue-400" />
                  </div>
                  <h4 className="text-white text-lg font-light mb-2">Message Us</h4>
                  <p className="text-white/50 text-sm mb-4 font-light">
                    Get instant responses via WhatsApp or email
                  </p>
                  <div className="text-blue-400 text-sm font-light">{companyInfo.contact.email}</div>
                </div>
              </div>
              
              <div className="group p-6 bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl hover:border-amber-500/50 transition-all">
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 mb-4">
                    <MapPin className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h4 className="text-white text-lg font-light mb-2">Visit Us</h4>
                  <p className="text-white/50 text-sm mb-4 font-light">
                    Schedule an in-person consultation at our office
                  </p>
                  <div className="text-emerald-400 text-sm font-light">{companyInfo.contact.address}</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="group/btn relative px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-sm font-semibold hover:shadow-2xl hover:shadow-amber-500/30 hover:scale-105 transition-all duration-300">
                <span className="relative z-10 flex items-center gap-3">
                  Schedule Private Consultation
                  <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-2" />
                </span>
              </button>
              
              <button className="group/btn relative px-10 py-4 bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-500 overflow-hidden">
                <span className="relative z-10 flex items-center gap-3 text-sm font-light">
                  View All Properties
                  <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-2" />
                </span>
                <div className="absolute inset-0 bg-amber-500 transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 pt-12 border-t border-white/10">
              <div className="flex flex-wrap justify-center items-center gap-8 text-white/50 text-xs uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-400" />
                  <span className="font-light">Verified Luxury Properties</span>
                </div>
                <div className="h-4 w-px bg-white/20" />
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="font-light">Premium Locations Only</span>
                </div>
                <div className="h-4 w-px bg-white/20" />
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span className="font-light">Dedicated Concierge</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute top-1/4 left-8 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-8 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
      </section>
    </div>
  );
};

export default UltraHomePage;