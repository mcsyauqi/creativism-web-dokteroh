import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { services, process } from '../data/services';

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

// Page Header
function PageHeader() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 memphis-pattern opacity-20" />
      <div className="absolute top-40 left-10 w-60 h-60 bg-[#EF4444] rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-[#FBBF24] rounded-full opacity-20 blur-3xl" />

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
            🎯
          </motion.span>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            From concept to execution, we got you covered! Whatever event you're planning,
            we have the expertise to make it memorable.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Service Detail Card
function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      id={service.id}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center mb-24`}
    >
      {/* Image */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="w-full lg:w-1/2"
      >
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-80 sm:h-[450px] object-cover"
          />
          <div
            className="absolute inset-0 opacity-30"
            style={{ background: `linear-gradient(135deg, ${service.color}50, transparent)` }}
          />
          {/* Floating badge */}
          <motion.div
            initial={{ rotate: -5 }}
            whileHover={{ rotate: 0, scale: 1.1 }}
            className="absolute top-6 right-6 bg-white px-4 py-2 rounded-full shadow-lg"
          >
            <span className="font-heading text-sm" style={{ color: service.color }}>
              {service.tagline} {service.emoji}
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="w-full lg:w-1/2">
        <div
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full mb-6"
          style={{ backgroundColor: `${service.color}15` }}
        >
          <Icon size={24} style={{ color: service.color }} />
          <span className="font-medium text-gray-700">{service.title}</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl text-gray-900 mb-4">
          {service.tagline} {service.emoji}
        </h2>

        <p className="text-gray-600 text-lg mb-8">
          {service.description}
        </p>

        {/* Offerings list */}
        <div className="space-y-3 mb-8">
          {service.offerings.map((offering, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${service.color}20` }}
              >
                <Check size={14} style={{ color: service.color }} />
              </div>
              <span className="text-gray-700">{offering}</span>
            </motion.div>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm text-gray-500">Starting from</p>
            <p className="font-heading text-2xl" style={{ color: service.color }}>
              {service.priceRange}
            </p>
          </div>
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2"
              style={{ backgroundColor: service.color }}
            >
              Get Quote
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

// Services Section
function ServicesSection() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}

// Process Section
function ProcessSection() {
  return (
    <section className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#EF4444] rounded-full opacity-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#FBBF24] rounded-full opacity-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-white mb-4">
            Our Process
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From first call sampai event selesai, ini step-step yang kita lalui bareng
          </p>
        </motion.div>

        {/* Process steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#EF4444] via-[#FBBF24] to-[#3B82F6] hidden lg:block" />

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
          >
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                variants={fadeInUp}
                className="relative"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 text-center h-full">
                  {/* Step number */}
                  <div className="w-12 h-12 bg-gradient-to-br from-[#EF4444] to-[#FBBF24] rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                    <span className="font-heading text-white text-xl">{step.step}</span>
                  </div>

                  {/* Emoji */}
                  <span className="text-4xl block mb-4">{step.icon}</span>

                  {/* Title */}
                  <h3 className="font-heading text-xl text-white mb-3">{step.title}</h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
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
          className="relative bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-[40px] p-12 sm:p-16 text-center overflow-hidden"
        >
          {/* Decorative */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10">
            <h2 className="font-heading text-4xl sm:text-5xl text-white mb-6">
              Ready to Cure Your Boring Event?
            </h2>
            <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto">
              Let's discuss your event and create something memorable together!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-[#EF4444] px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  Get Free Consultation
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/packages">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
                >
                  View Packages
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Services Page
export default function Services() {
  return (
    <main>
      <PageHeader />
      <ServicesSection />
      <ProcessSection />
      <CTASection />
    </main>
  );
}
