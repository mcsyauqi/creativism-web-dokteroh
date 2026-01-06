import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Calendar, Star, ArrowRight, ExternalLink } from 'lucide-react';
import { portfolioData, eventTypes } from '../data/portfolio';
import { Link } from 'react-router-dom';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

// Page Header
function PageHeader() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 memphis-pattern opacity-20" />
      <div className="absolute top-40 right-10 w-60 h-60 bg-[#3B82F6] rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#FBBF24] rounded-full opacity-20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-block text-6xl mb-6"
          >
            🎨
          </motion.span>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-gray-900 mb-6">
            Our Work
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            200+ events and counting! Dari corporate gathering sampai brand activation,
            lihat bagaimana kita transformasi setiap event jadi memorable experience.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Filter Buttons
function FilterButtons({ activeFilter, setActiveFilter }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="flex flex-wrap justify-center gap-3 mb-12"
    >
      {eventTypes.map((type) => (
        <motion.button
          key={type.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveFilter(type.id)}
          className={`px-6 py-3 rounded-full font-medium transition-all ${
            activeFilter === type.id
              ? 'bg-[#EF4444] text-white shadow-lg shadow-red-500/30'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          {type.label}
        </motion.button>
      ))}
    </motion.div>
  );
}

// Portfolio Card
function PortfolioCard({ event, onClick, index }) {
  const sizeClasses = {
    small: 'h-64',
    medium: 'h-80',
    large: 'h-96'
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className={`relative overflow-hidden rounded-3xl ${sizeClasses[event.size]}`}>
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span className="inline-block px-3 py-1 bg-[#EF4444] text-white text-xs font-medium rounded-full mb-3 capitalize">
            {event.type}
          </span>
          <h3 className="font-heading text-xl text-white mb-1 line-clamp-2">{event.title}</h3>
          <p className="text-white/80 text-sm">{event.client}</p>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#EF4444]/90 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div
            initial={{ y: 20 }}
            whileHover={{ y: 0 }}
            className="text-center text-white"
          >
            <p className="font-heading text-2xl mb-2">{event.title}</p>
            <p className="text-white/80 mb-4">{event.attendees} attendees</p>
            <span className="inline-flex items-center gap-2 bg-white text-[#EF4444] px-4 py-2 rounded-full font-medium">
              View Details <ExternalLink size={16} />
            </span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// Portfolio Grid
function PortfolioGrid({ events, onEventClick }) {
  return (
    <motion.div
      layout
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <AnimatePresence mode="popLayout">
        {events.map((event, index) => (
          <PortfolioCard
            key={event.id}
            event={event}
            index={index}
            onClick={() => onEventClick(event)}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

// Event Modal
function EventModal({ event, onClose }) {
  if (!event) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 sm:h-80">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
          <div className="absolute bottom-6 left-6">
            <span className="inline-block px-3 py-1 bg-[#EF4444] text-white text-sm font-medium rounded-full mb-2 capitalize">
              {event.type}
            </span>
            <h2 className="font-heading text-3xl text-white">{event.title}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Stats */}
          <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#EF4444]/10 rounded-full flex items-center justify-center">
                <Users className="text-[#EF4444]" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Attendees</p>
                <p className="font-semibold">{event.attendees}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#FBBF24]/10 rounded-full flex items-center justify-center">
                <Calendar className="text-[#FBBF24]" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Year</p>
                <p className="font-semibold">{event.year}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#3B82F6]/10 rounded-full flex items-center justify-center">
                <Star className="text-[#3B82F6]" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Client</p>
                <p className="font-semibold">{event.client}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="font-heading text-xl text-gray-900 mb-3">About the Event</h3>
            <p className="text-gray-600">{event.description}</p>
          </div>

          {/* Challenge & Solution */}
          {event.challenge && (
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-[#EF4444]/5 rounded-2xl p-6">
                <h4 className="font-heading text-lg text-[#EF4444] mb-2">The Challenge</h4>
                <p className="text-gray-600 text-sm">{event.challenge}</p>
              </div>
              <div className="bg-[#10B981]/5 rounded-2xl p-6">
                <h4 className="font-heading text-lg text-[#10B981] mb-2">Our Solution</h4>
                <p className="text-gray-600 text-sm">{event.solution}</p>
              </div>
            </div>
          )}

          {/* Result */}
          {event.result && (
            <div className="bg-[#FBBF24]/10 rounded-2xl p-6 mb-8">
              <h4 className="font-heading text-lg text-gray-900 mb-2">The Result</h4>
              <p className="text-gray-700">{event.result}</p>
            </div>
          )}

          {/* Testimonial */}
          {event.testimonial && (
            <div className="bg-gray-50 rounded-2xl p-6">
              <p className="text-gray-600 italic mb-4">"{event.testimonial.text}"</p>
              <p className="text-sm font-medium text-gray-900">— {event.testimonial.author}</p>
            </div>
          )}

          {/* CTA */}
          <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row gap-4 justify-between items-center">
            <p className="text-gray-500">Want something similar?</p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2"
              >
                Let's Talk
                <ArrowRight size={18} />
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Featured Case Studies
function CaseStudies() {
  const featured = portfolioData.filter(e => e.featured).slice(0, 3);

  return (
    <section className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-white mb-4">
            Featured Case Studies
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Deep dive into some of our most impactful events
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-[#EF4444] text-white text-xs font-medium rounded-full mb-3 capitalize">
                  {event.type}
                </span>
                <h3 className="font-heading text-xl text-white mb-2">{event.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{event.client} • {event.attendees} attendees</p>
                <p className="text-gray-300 text-sm line-clamp-2">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-[#3B82F6] rounded-[40px] p-12 sm:p-16 text-center overflow-hidden"
        >
          {/* Decorative */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10">
            <h2 className="font-heading text-4xl sm:text-5xl text-white mb-6">
              Want Your Event Featured Here?
            </h2>
            <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto">
              Let's create something amazing together that'll be talked about for years!
            </p>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#3B82F6] px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 hover:bg-gray-100 transition-colors mx-auto"
              >
                Start Your Project
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Portfolio Page
export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = activeFilter === 'all'
    ? portfolioData
    : portfolioData.filter(event => event.type === activeFilter);

  return (
    <main>
      <PageHeader />

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FilterButtons activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
          <PortfolioGrid events={filteredEvents} onEventClick={setSelectedEvent} />
        </div>
      </section>

      <CaseStudies />
      <CTASection />

      {/* Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
        )}
      </AnimatePresence>
    </main>
  );
}
