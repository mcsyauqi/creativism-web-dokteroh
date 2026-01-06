import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Mail, Phone, MapPin, Heart } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Corporate Events', path: '/services#corporate' },
    { label: 'Community Gatherings', path: '/services#community' },
    { label: 'Workshops & Seminars', path: '/services#workshop' },
    { label: 'Brand Activations', path: '/services#brand' },
  ],
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Packages', path: '/packages' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-[#EF4444] rounded-full opacity-10 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#FBBF24] rounded-full opacity-10 translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-[#EF4444] rounded-full flex items-center justify-center">
                  <span className="font-heading text-white text-xl">Oh!</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FBBF24] rounded-full" />
              </div>
              <span className="font-heading text-2xl text-white">Dokter Oh</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              We Cure Boring Events! Event organizer yang bikin gathering, workshop, dan corporate event jadi memorable.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://instagram.com/dokter.oh"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="mailto:hello@dokteroh.id"
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="w-10 h-10 bg-[#EF4444] rounded-xl flex items-center justify-center"
              >
                <Mail size={20} />
              </motion.a>
              <motion.a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center"
              >
                <Phone size={20} />
              </motion.a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-xl mb-4 text-[#FBBF24]">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading text-xl mb-4 text-[#FBBF24]">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-xl mb-4 text-[#FBBF24]">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-[#EF4444] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">WhatsApp</p>
                  <a href="https://wa.me/6281234567890" className="text-gray-400 text-sm hover:text-white">
                    0812-DOKTEROH
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-[#EF4444] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Email</p>
                  <a href="mailto:hello@dokteroh.id" className="text-gray-400 text-sm hover:text-white">
                    hello@dokteroh.id
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#EF4444] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Office</p>
                  <p className="text-gray-400 text-sm">
                    Jakarta, Indonesia
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 Dokter Oh. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            Created with <Heart size={14} className="text-[#EF4444] fill-current" /> by{' '}
            <a href="https://creativism.id" target="_blank" rel="noopener noreferrer" className="text-[#FBBF24] hover:underline">
              Creativism
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
