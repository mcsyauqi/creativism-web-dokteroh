import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Quote, ArrowRight, Users, Calendar, Trophy } from 'lucide-react';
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

// Page Header
function PageHeader() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 memphis-pattern opacity-20" />
      <div className="absolute top-40 left-10 w-60 h-60 bg-[#FBBF24] rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-0 right-20 w-80 h-80 bg-[#EF4444] rounded-full opacity-20 blur-3xl" />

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
            ❤️
          </motion.span>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-gray-900 mb-6">
            Happy Clients
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it! Here's what our clients say about working with Dokter Oh.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Stats Section
function StatsSection() {
  const stats = [
    { icon: Users, number: '50+', label: 'Corporate Clients', color: '#EF4444' },
    { icon: Calendar, number: '200+', label: 'Events Delivered', color: '#FBBF24' },
    { icon: Trophy, number: '4.9/5', label: 'Average Rating', color: '#3B82F6' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="text-center"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <Icon size={32} style={{ color: stat.color }} />
                </div>
                <p className="font-heading text-4xl text-gray-900 mb-1">{stat.number}</p>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// Featured Testimonial
function FeaturedTestimonial() {
  const featured = testimonials.find(t => t.featured);

  return (
    <section className="py-24 bg-gradient-to-br from-[#EF4444] to-[#DC2626] relative overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute top-10 right-10 w-60 h-60 border-4 border-white/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-10 left-10 w-40 h-40 border-4 border-white/10 rounded-full"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Quote className="w-20 h-20 text-white/20 mx-auto mb-8" />

          <p className="text-2xl sm:text-3xl md:text-4xl text-white font-medium leading-relaxed mb-10">
            "{featured?.text}"
          </p>

          <div className="flex items-center justify-center gap-4 mb-6">
            <img
              src={featured?.image}
              alt={featured?.name}
              className="w-20 h-20 rounded-full border-4 border-white/30 object-cover"
            />
            <div className="text-left">
              <p className="text-white font-semibold text-xl">{featured?.name}</p>
              <p className="text-white/80">{featured?.role}</p>
              <p className="text-white/60 text-sm">{featured?.company}</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 bg-white/10 px-4 py-2 rounded-full">
            {[...Array(featured?.rating || 5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-[#FBBF24] fill-current" />
            ))}
          </div>

          <p className="text-white/60 text-sm mt-4">
            Event: {featured?.event}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Testimonials Grid
function TestimonialsGrid() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-gray-900 mb-4">
            What They Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Testimonials from our happy clients across different industries
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-[#EF4444]/20 mb-4" />

              {/* Text */}
              <p className="text-gray-700 mb-6 line-clamp-4">"{testimonial.text}"</p>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#FBBF24] fill-current" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  <p className="text-gray-400 text-sm">{testimonial.company}</p>
                </div>
              </div>

              {/* Event badge */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <span className="text-sm text-gray-500">Event: </span>
                <span className="text-sm text-[#EF4444] font-medium">{testimonial.event}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Video Testimonials Section (Placeholder)
function VideoTestimonialsSection() {
  const videos = [
    { id: 1, title: 'Bank Nusantara - Annual Gathering', thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop' },
    { id: 2, title: 'Tech Community Festival', thumbnail: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop' },
    { id: 3, title: 'TechBrand Product Launch', thumbnail: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=400&h=300&fit=crop' },
  ];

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
            Video Testimonials
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Watch our clients share their experience working with us
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 bg-white rounded-full flex items-center justify-center"
                  >
                    <div className="w-0 h-0 border-l-[20px] border-l-[#EF4444] border-y-[12px] border-y-transparent ml-1" />
                  </motion.div>
                </div>
              </div>
              <p className="text-white font-medium mt-4">{video.title}</p>
            </motion.div>
          ))}
        </motion.div>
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
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10">
            <h2 className="font-heading text-4xl sm:text-5xl text-white mb-6">
              Ready to Join Our Happy Clients?
            </h2>
            <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto">
              Let's create an event that your attendees will talk about for years!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-[#3B82F6] px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  Start Your Event
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
                >
                  See Our Work
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Testimonials Page
export default function Testimonials() {
  return (
    <main>
      <PageHeader />
      <StatsSection />
      <FeaturedTestimonial />
      <TestimonialsGrid />
      <VideoTestimonialsSection />
      <CTASection />
    </main>
  );
}
