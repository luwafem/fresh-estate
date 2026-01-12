import React from 'react';
import { motion } from 'framer-motion';
import { 
  Instagram, 
  Twitter, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  ChevronRight,
  Shield,
  Globe,
  MessageCircle,
  Award,
  Users,
  Clock,
  ArrowUp
} from 'lucide-react';

const UltraFooter = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Properties',
      links: [
        { label: 'Luxury Villas', exclusive: true },
        { label: 'Penthouses' },
        { label: 'Waterfront Estates' },
        { label: 'Gated Communities' },
        { label: 'Private Islands', exclusive: true }
      ]
    },
    {
      title: 'Locations',
      links: [
        { label: 'Victoria Island' },
        { label: 'Ikoyi' },
        { label: 'Banana Island' },
        { label: 'Asokoro' },
        { label: 'Eko Atlantic' }
      ]
    },
    {
      title: 'Services',
      links: [
        { label: 'Property Management' },
        { label: 'Investment Advisory' },
        { label: 'Legal Services' },
        { label: 'Concierge' },
        { label: 'Interior Design' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us' },
        { label: 'Our Team' },
        { label: 'Careers' },
        { label: 'Press' },
        { label: 'Blog' }
      ]
    }
  ];

  const certifications = [
    { name: 'Luxury Portfolio', icon: <Award className="w-4 h-4" /> },
    { name: 'Verified Properties', icon: <Shield className="w-4 h-4" /> },
    { name: '24/7 Support', icon: <Clock className="w-4 h-4" /> },
    { name: '15+ Years Experience', icon: <Users className="w-4 h-4" /> }
  ];

  return (
    <footer className="relative bg-black pt-20 pb-12 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                  <span className="text-black text-xl font-bold">EH</span>
                </div>
                <div>
                  <div className="text-white text-2xl font-light tracking-wider">ELITE HOMES</div>
                  <div className="text-white/50 text-xs uppercase tracking-[0.3em]">LUXURY REAL ESTATE</div>
                </div>
              </div>
              
              <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-md">
                Representing Nigeria's most exclusive properties and discerning clients since 2008. 
                Where exceptional homes meet exceptional service.
              </p>

              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 group">
                  <div className="p-2.5 border border-white/10 group-hover:border-amber-500/50 transition-all">
                    <Phone className="w-4 h-4 text-white/70 group-hover:text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs">Enquiries</div>
                    <div className="text-white text-sm font-light">+234 700 ELITE</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 group">
                  <div className="p-2.5 border border-white/10 group-hover:border-amber-500/50 transition-all">
                    <Mail className="w-4 h-4 text-white/70 group-hover:text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs">Email</div>
                    <div className="text-white text-sm font-light">enquiry@elitehomes.ng</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 group">
                  <div className="p-2.5 border border-white/10 group-hover:border-amber-500/50 transition-all">
                    <MapPin className="w-4 h-4 text-white/70 group-hover:text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs">Headquarters</div>
                    <div className="text-white text-sm font-light">Victoria Island, Lagos</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {footerSections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <h3 className="text-white text-sm font-light uppercase tracking-wider mb-6 pb-2 border-b border-white/10">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <a 
                          href="#"
                          className="group flex items-center gap-2 text-white/50 hover:text-amber-400 text-sm font-light transition-colors"
                        >
                          <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          {link.label}
                          {link.exclusive && (
                            <span className="text-xs text-amber-400 ml-2">Exclusive</span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <div 
                key={cert.name}
                className="flex items-center gap-3 p-4 border border-white/10 hover:border-amber-500/30 transition-all group"
              >
                <div className="text-amber-400 group-hover:scale-110 transition-transform">
                  {cert.icon}
                </div>
                <div>
                  <div className="text-white text-sm font-light">{cert.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-gradient-to-r from-white/5 to-transparent border border-white/10 p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div>
              <h3 className="text-white text-lg font-light mb-2">Stay Informed</h3>
              <p className="text-white/50 text-sm">
                Receive exclusive market insights and new property listings.
              </p>
            </div>
            
            <div className="lg:col-span-2">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-6 py-4 bg-transparent border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-amber-500"
                />
                <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold hover:shadow-xl hover:shadow-amber-500/20 transition-all">
                  Subscribe
                </button>
              </div>
              <p className="text-white/30 text-xs mt-3">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="text-white/50 text-sm mb-1">
                © {currentYear} Elite Homes. All rights reserved.
              </div>
              <div className="text-white/30 text-xs">
                Luxury real estate services across Nigeria
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="text-white/50 hover:text-white text-sm font-light">
                Privacy Policy
              </a>
              <a href="#" className="text-white/50 hover:text-white text-sm font-light">
                Terms of Service
              </a>
              <a href="#" className="text-white/50 hover:text-white text-sm font-light">
                Cookie Policy
              </a>
              <a href="#" className="text-white/50 hover:text-white text-sm font-light">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-40 group"
      >
        <div className="p-3 bg-black/50 backdrop-blur-xl border border-white/10 hover:border-amber-500/50 text-white/70 hover:text-amber-400 transition-all">
          <ArrowUp className="w-5 h-5" />
        </div>
      </button>
    </footer>
  );
};

export default UltraFooter;