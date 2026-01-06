import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Sparkles,
  Zap,
  Target,
  CheckCircle2,
  Quote
} from 'lucide-react';
import { homeServices } from '../data/services';
import { portfolioData } from '../data/portfolio';
import { clients, stats } from '../data/clients';
import { testimonials } from '../data/testimonials';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background decorations */}
      <div className="absolute inset-0 memphis-pattern opacity-30" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#EF4444] rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#FBBF24] rounded-full opacity-20 blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-[#3B82F6] rounded-full opacity-20 blur-3xl" />

      {/* Floating shapes */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-32 right-20 w-20 h-20 bg-[#FBBF24] rounded-2xl hidden lg:block"
      />
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-40 left-20 w-16 h-16 bg-[#3B82F6] rounded-full hidden lg:block"
      />
      <motion.div
        animate={{ y: [-15, 15, -15], rotate: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute top-1/2 right-32 w-12 h-12 bg-[#EF4444] rounded-xl hidden lg:block"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg mb-8"
          >
            <Sparkles className="text-[#FBBF24]" size={20} />
            <span className="text-sm font-medium text-gray-700">Event Organizer that Actually Fun!</span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gray-900 mb-6"
          >
            WE CURE{' '}
            <span className="relative inline-block">
              <span className="text-[#EF4444]">BORING</span>
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 20"
                fill="none"
              >
                <motion.path
                  d="M0 10 Q50 0 100 10 T200 10"
                  stroke="#FBBF24"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </motion.svg>
            </span>
            <br />
            EVENTS!
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10"
          >
            Event organizer yang bikin gathering, workshop, dan corporate event jadi memorable.{' '}
            <span className="font-semibold text-gray-900">No more snooze-fest!</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2 text-lg px-8 py-4"
              >
                Let's Create Something!
                <ArrowRight size={20} />
              </motion.button>
            </Link>
            <Link to="/portfolio">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline text-lg px-8 py-4"
              >
                See Our Work
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="text-center"
              >
                <p className="font-heading text-4xl sm:text-5xl text-[#EF4444]">{stat.number}</p>
                <p className="text-gray-600 text-sm sm:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gray-400 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-gray-900 mb-4">
            Our Superpowers
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Whatever your event needs, we got you covered with creativity and professionalism
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {homeServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="card p-8 text-center group cursor-pointer"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6"
                  style={{ backgroundColor: `${service.color}20` }}
                >
                  <Icon size={32} style={{ color: service.color }} />
                </div>
                <h3 className="font-heading text-xl text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline flex items-center gap-2 mx-auto"
            >
              Explore All Services
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// Portfolio Section
function PortfolioSection() {
  const featuredEvents = portfolioData.filter(event => event.featured).slice(0, 6);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFFBEB] via-white to-[#FFFBEB]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-gray-900 mb-4">
            Our Work
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            200+ events and counting! Here are some of our recent highlights
          </p>
        </motion.div>

        {/* Portfolio grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-3xl ${
                index === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <div className={`relative ${index === 0 ? 'h-[500px]' : 'h-64'}`}>
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block px-3 py-1 bg-[#EF4444] text-white text-xs font-medium rounded-full mb-3 capitalize">
                    {event.type}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl text-white mb-1">{event.title}</h3>
                  <p className="text-white/80 text-sm">{event.client} • {event.attendees} attendees</p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#EF4444]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link
                    to="/portfolio"
                    className="bg-white text-[#EF4444] px-6 py-3 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/portfolio">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2 mx-auto"
            >
              See All 200+ Events
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// Why Us Section
function WhyUsSection() {
  const differentiators = [
    {
      icon: Sparkles,
      title: 'Creative AF',
      description: 'Konsep fresh yang bikin peserta excited dan engagement tinggi. No boring templates here!',
      color: '#EF4444'
    },
    {
      icon: CheckCircle2,
      title: 'Execution Solid',
      description: 'Di balik fun ada planning yang matang. Detail-oriented dari venue sampai timeline.',
      color: '#3B82F6'
    },
    {
      icon: Target,
      title: 'ROI Focused',
      description: 'Events yang achieve client objectives. Kita measure success, bukan cuma bikin happy.',
      color: '#FBBF24'
    }
  ];

  return (
    <section className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#EF4444] rounded-full opacity-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#FBBF24] rounded-full opacity-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-white mb-4">
            Why We're Different
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            What makes Dokter Oh the right prescription for your event needs
          </p>
        </motion.div>

        {/* Differentiators */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center"
              >
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Icon size={40} style={{ color: item.color }} />
                </div>
                <h3 className="font-heading text-2xl text-white mb-4">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// Clients Section
function ClientsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl text-gray-900 mb-4">
            Trusted by Cool Brands
          </h2>
          <p className="text-gray-600">
            From startups to corporations, they trust us with their events
          </p>
        </motion.div>

        {/* Client logos */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6"
        >
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              variants={fadeInUp}
              whileHover={{ scale: 1.1 }}
              className="bg-gray-50 rounded-2xl p-6 flex items-center justify-center aspect-square"
            >
              <span className="font-heading text-2xl text-gray-400">{client.logo}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Testimonial Section
function TestimonialSection() {
  const featured = testimonials.find(t => t.featured);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#EF4444] to-[#DC2626]" />

      {/* Decorative elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-10 right-10 w-40 h-40 border-4 border-white/20 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-10 left-10 w-32 h-32 border-4 border-white/20 rounded-full"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Quote className="w-16 h-16 text-white/30 mx-auto mb-8" />

          <p className="text-2xl sm:text-3xl md:text-4xl text-white font-medium leading-relaxed mb-8">
            "{featured?.text}"
          </p>

          <div className="flex items-center justify-center gap-4">
            <img
              src={featured?.image}
              alt={featured?.name}
              className="w-16 h-16 rounded-full border-4 border-white/30"
            />
            <div className="text-left">
              <p className="text-white font-semibold">{featured?.name}</p>
              <p className="text-white/70 text-sm">{featured?.role}, {featured?.company}</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1 mt-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-[#FBBF24] fill-current" />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-[#FBBF24] rounded-[40px] p-12 sm:p-16 text-center overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/20 rounded-full translate-x-1/2 translate-y-1/2" />
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-20 right-20 w-16 h-16 bg-[#EF4444] rounded-2xl hidden lg:block"
          />

          <div className="relative z-10">
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-gray-900 mb-6">
              Got an Event?<br />Let's Talk!
            </h2>
            <p className="text-gray-800 text-lg mb-10 max-w-xl mx-auto">
              Tell us about your event and let's create something memorable together. Free consultation, no strings attached!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 hover:bg-gray-800 transition-colors"
                >
                  Get a Quote
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <motion.a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-500 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 hover:bg-green-600 transition-colors"
              >
                <Zap size={20} />
                WhatsApp Us
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Home Page
export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <WhyUsSection />
      <ClientsSection />
      <TestimonialSection />
      <CTASection />
    </main>
  );
}
