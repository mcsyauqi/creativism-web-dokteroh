import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Sparkles,
  Zap,
  Target,
  CheckCircle2,
  Quote,
  Building2,
  PartyPopper,
  GraduationCap,
  Megaphone
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { clients, stats } from '../data/clients';
import { testimonials } from '../data/testimonials';

// Hero Section
function HeroSection() {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '100px',
      paddingBottom: '60px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background */}
      <div className="memphis-pattern" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
      <div style={{ position: 'absolute', top: '80px', left: '40px', width: '256px', height: '256px', backgroundColor: '#EF4444', borderRadius: '50%', opacity: 0.2, filter: 'blur(60px)' }} />
      <div style={{ position: 'absolute', bottom: '80px', right: '40px', width: '320px', height: '320px', backgroundColor: '#FBBF24', borderRadius: '50%', opacity: 0.2, filter: 'blur(60px)' }} />
      <div style={{ position: 'absolute', top: '50%', left: '25%', width: '160px', height: '160px', backgroundColor: '#3B82F6', borderRadius: '50%', opacity: 0.2, filter: 'blur(60px)' }} />

      {/* Floating shapes - hidden on mobile */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        style={{
          position: 'absolute',
          top: '128px',
          right: '80px',
          width: '80px',
          height: '80px',
          backgroundColor: '#FBBF24',
          borderRadius: '16px'
        }}
        className="floating-shape"
      />
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '160px',
          left: '80px',
          width: '64px',
          height: '64px',
          backgroundColor: '#3B82F6',
          borderRadius: '50%'
        }}
        className="floating-shape"
      />
      <motion.div
        animate={{ y: [-15, 15, -15], rotate: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        style={{
          position: 'absolute',
          top: '50%',
          right: '128px',
          width: '48px',
          height: '48px',
          backgroundColor: '#EF4444',
          borderRadius: '12px'
        }}
        className="floating-shape"
      />

      <div className="container-custom" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ textAlign: 'center' }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'white',
              padding: '8px 16px',
              borderRadius: '9999px',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
              marginBottom: '32px'
            }}
          >
            <Sparkles style={{ color: '#FBBF24' }} size={20} />
            <span style={{ fontSize: '14px', fontWeight: 500, color: '#374151' }}>Event Organizer that Actually Fun!</span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 5rem)',
              color: '#111827',
              marginBottom: '24px',
              lineHeight: 1.1
            }}
          >
            WE CURE{' '}
            <span style={{ color: '#EF4444', position: 'relative', display: 'inline-block' }}>
              BORING
              <svg
                style={{ position: 'absolute', bottom: '-8px', left: 0, width: '100%', height: '20px' }}
                viewBox="0 0 200 20"
                fill="none"
              >
                <path
                  d="M0 10 Q50 0 100 10 T200 10"
                  stroke="#FBBF24"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
            <br />
            EVENTS!
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontSize: '1.125rem',
              color: '#6b7280',
              maxWidth: '640px',
              margin: '0 auto 40px',
              lineHeight: 1.7
            }}
          >
            Event organizer yang bikin gathering, workshop, dan corporate event jadi memorable.{' '}
            <span style={{ fontWeight: 600, color: '#111827' }}>No more snooze-fest!</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="hero-buttons"
          >
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
                style={{ fontSize: '1.125rem', padding: '16px 32px' }}
              >
                Let's Create Something!
                <ArrowRight size={20} />
              </motion.button>
            </Link>
            <Link to="/portfolio">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline"
                style={{ fontSize: '1.125rem', padding: '16px 32px' }}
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
            className="hero-stats"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <p className="stat-number">{stat.number}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)'
        }}
      >
        <div style={{
          width: '24px',
          height: '40px',
          border: '2px solid #9ca3af',
          borderRadius: '9999px',
          display: 'flex',
          justifyContent: 'center',
          paddingTop: '8px'
        }}>
          <div style={{ width: '6px', height: '12px', backgroundColor: '#9ca3af', borderRadius: '9999px' }} />
        </div>
      </motion.div>

      <style>{`
        .floating-shape { display: none; }
        .hero-buttons {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-bottom: 64px;
        }
        .hero-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          max-width: 800px;
          margin: 0 auto;
        }
        @media (min-width: 640px) {
          .hero-buttons { flex-direction: row; }
          .hero-stats { grid-template-columns: repeat(4, 1fr); }
        }
        @media (min-width: 1024px) {
          .floating-shape { display: block; }
        }
      `}</style>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const services = [
    {
      id: 'corporate',
      title: 'Corporate Events',
      description: 'Townhall, annual party, team building',
      icon: Building2,
      color: '#EF4444'
    },
    {
      id: 'community',
      title: 'Community Gatherings',
      description: 'Meetups, festivals, celebrations',
      icon: PartyPopper,
      color: '#FBBF24'
    },
    {
      id: 'workshop',
      title: 'Workshops & Training',
      description: 'Educational, skill-based events',
      icon: GraduationCap,
      color: '#3B82F6'
    },
    {
      id: 'brand',
      title: 'Brand Activations',
      description: 'Product launch, pop-up, experiential',
      icon: Megaphone,
      color: '#10B981'
    }
  ];

  return (
    <section style={{ padding: '96px 0', backgroundColor: 'white' }}>
      <div className="container-custom">
        {/* Section header */}
        <div className="section-header">
          <h2 className="section-title">Our Superpowers</h2>
          <p className="section-subtitle">
            Whatever your event needs, we got you covered with creativity and professionalism
          </p>
        </div>

        {/* Services grid */}
        <div className="grid-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                whileHover={{ y: -8 }}
                className="service-card"
              >
                <div
                  className="service-icon"
                  style={{ backgroundColor: `${service.color}20` }}
                >
                  <Icon size={32} style={{ color: service.color }} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link to="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
            >
              Explore All Services
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// Portfolio Section
function PortfolioSection() {
  const featuredEvents = portfolioData.filter(event => event.featured).slice(0, 3);

  return (
    <section style={{ padding: '96px 0', backgroundColor: '#FFFBEB' }}>
      <div className="container-custom">
        {/* Section header */}
        <div className="section-header">
          <h2 className="section-title">Our Work</h2>
          <p className="section-subtitle">
            200+ events and counting! Here are some of our recent highlights
          </p>
        </div>

        {/* Portfolio grid */}
        <div className="portfolio-home-grid">
          {featuredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              whileHover={{ y: -5 }}
              className={`portfolio-card portfolio-item-${index}`}
            >
              <img src={event.image} alt={event.title} />
              <div className="portfolio-overlay" />
              <div className="portfolio-content">
                <span className="portfolio-badge">{event.type}</span>
                <h3 className="portfolio-title">{event.title}</h3>
                <p className="portfolio-info">{event.client} • {event.attendees} attendees</p>
              </div>
              <Link to="/portfolio" className="portfolio-hover">
                <span style={{
                  backgroundColor: 'white',
                  color: '#EF4444',
                  padding: '12px 24px',
                  borderRadius: '9999px',
                  fontWeight: 600
                }}>
                  View Details
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link to="/portfolio">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              See All 200+ Events
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </div>
      </div>

      <style>{`
        .portfolio-home-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        .portfolio-item-0 { height: 300px; }
        .portfolio-item-1, .portfolio-item-2 { height: 250px; }
        @media (min-width: 640px) {
          .portfolio-home-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .portfolio-item-0 {
            grid-column: span 2;
            height: 400px;
          }
        }
        @media (min-width: 1024px) {
          .portfolio-item-0 { height: 450px; }
          .portfolio-item-1, .portfolio-item-2 { height: 280px; }
        }
      `}</style>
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
    <section style={{
      padding: '96px 0',
      backgroundColor: '#111827',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '320px',
        height: '320px',
        backgroundColor: '#EF4444',
        borderRadius: '50%',
        opacity: 0.1,
        transform: 'translate(50%, -50%)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '240px',
        height: '240px',
        backgroundColor: '#FBBF24',
        borderRadius: '50%',
        opacity: 0.1,
        transform: 'translate(-50%, 50%)'
      }} />

      <div className="container-custom" style={{ position: 'relative', zIndex: 10 }}>
        {/* Section header */}
        <div className="section-header">
          <h2 className="section-title" style={{ color: 'white' }}>Why We're Different</h2>
          <p className="section-subtitle" style={{ color: '#9ca3af' }}>
            What makes Dokter Oh the right prescription for your event needs
          </p>
        </div>

        {/* Differentiators */}
        <div className="grid-3">
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -8 }}
                className="diff-card"
              >
                <div
                  className="diff-icon"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Icon size={40} style={{ color: item.color }} />
                </div>
                <h3 className="diff-title">{item.title}</h3>
                <p className="diff-desc">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Clients Section
function ClientsSection() {
  return (
    <section style={{ padding: '96px 0', backgroundColor: 'white' }}>
      <div className="container-custom">
        {/* Section header */}
        <div className="section-header">
          <h2 className="section-title">Trusted by Cool Brands</h2>
          <p className="section-subtitle">
            From startups to corporations, they trust us with their events
          </p>
        </div>

        {/* Client logos */}
        <div className="grid-6">
          {clients.map((client) => (
            <motion.div
              key={client.id}
              whileHover={{ scale: 1.05 }}
              className="client-logo"
            >
              <span>{client.logo}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonial Section
function TestimonialSection() {
  const featured = testimonials.find(t => t.featured);

  return (
    <section style={{
      padding: '96px 0',
      background: 'linear-gradient(135deg, #EF4444, #DC2626)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          top: '40px',
          right: '40px',
          width: '160px',
          height: '160px',
          border: '4px solid rgba(255,255,255,0.2)',
          borderRadius: '50%'
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '40px',
          width: '128px',
          height: '128px',
          border: '4px solid rgba(255,255,255,0.2)',
          borderRadius: '50%'
        }}
      />

      <div className="container-custom" style={{ position: 'relative', zIndex: 10, maxWidth: '800px' }}>
        <div style={{ textAlign: 'center' }}>
          <Quote style={{ width: '64px', height: '64px', color: 'rgba(255,255,255,0.3)', margin: '0 auto 32px' }} />

          <p className="testimonial-quote">
            "{featured?.text}"
          </p>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginBottom: '24px'
          }}>
            <img
              src={featured?.image}
              alt={featured?.name}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                border: '4px solid rgba(255,255,255,0.3)',
                objectFit: 'cover'
              }}
            />
            <div style={{ textAlign: 'left' }}>
              <p style={{ color: 'white', fontWeight: 600 }}>{featured?.name}</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                {featured?.role}, {featured?.company}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} style={{ width: '24px', height: '24px', color: '#FBBF24', fill: '#FBBF24' }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section style={{ padding: '96px 0' }}>
      <div className="container-custom">
        <div className="cta-box">
          {/* Decorative */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '160px',
            height: '160px',
            backgroundColor: 'rgba(255,255,255,0.2)',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)'
          }} />
          <div style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '240px',
            height: '240px',
            backgroundColor: 'rgba(255,255,255,0.2)',
            borderRadius: '50%',
            transform: 'translate(50%, 50%)'
          }} />
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="cta-floating-box"
          />

          <div style={{ position: 'relative', zIndex: 10 }}>
            <h2 className="cta-title">
              Got an Event?<br />Let's Talk!
            </h2>
            <p className="cta-desc">
              Tell us about your event and let's create something memorable together. Free consultation, no strings attached!
            </p>

            <div className="cta-buttons">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    backgroundColor: '#111827',
                    color: 'white',
                    padding: '16px 32px',
                    borderRadius: '9999px',
                    fontWeight: 600,
                    fontSize: '1.125rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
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
                style={{
                  backgroundColor: '#22c55e',
                  color: 'white',
                  padding: '16px 32px',
                  borderRadius: '9999px',
                  fontWeight: 600,
                  fontSize: '1.125rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                <Zap size={20} />
                WhatsApp Us
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cta-floating-box {
          position: absolute;
          top: 80px;
          right: 80px;
          width: 64px;
          height: 64px;
          backgroundColor: #EF4444;
          borderRadius: 16px;
          display: none;
        }
        .cta-buttons {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
        }
        @media (min-width: 640px) {
          .cta-buttons { flex-direction: row; }
        }
        @media (min-width: 1024px) {
          .cta-floating-box { display: block; }
        }
      `}</style>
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
