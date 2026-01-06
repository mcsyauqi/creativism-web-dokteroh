import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';

const navLinks = [
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/packages', label: 'Packages' },
  { path: '/about', label: 'About' },
  { path: '/testimonials', label: 'Testimonials' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'white' : 'transparent',
        boxShadow: scrolled ? '0 4px 6px -1px rgba(0,0,0,0.1)' : 'none',
        padding: scrolled ? '8px 0' : '16px 0'
      }}
    >
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 16px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '56px'
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <motion.div
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
              style={{ position: 'relative' }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#EF4444',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span className="font-heading" style={{ color: 'white', fontSize: '18px' }}>Oh!</span>
              </div>
              <div style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                width: '16px',
                height: '16px',
                backgroundColor: '#FBBF24',
                borderRadius: '50%'
              }} />
            </motion.div>
            <div className="logo-text">
              <span className="font-heading" style={{ fontSize: '24px', color: '#111827', display: 'block' }}>Dokter Oh</span>
              <p style={{ fontSize: '11px', color: '#6b7280', marginTop: '-4px' }}>We Cure Boring Events!</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav" style={{
            display: 'none',
            alignItems: 'center',
            gap: '32px'
          }}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  position: 'relative',
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: '15px',
                  color: location.pathname === link.path ? '#EF4444' : '#374151',
                  transition: 'color 0.2s ease'
                }}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: '#EF4444',
                    borderRadius: '1px'
                  }} />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Button & Mobile Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <motion.a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cta-button"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#EF4444',
                color: 'white',
                padding: '10px 20px',
                borderRadius: '9999px',
                fontWeight: 600,
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
            >
              <MessageCircle size={18} />
              Let's Talk!
            </motion.a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="mobile-menu-btn"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: '#374151'
              }}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              backgroundColor: 'white',
              borderTop: '1px solid #e5e7eb'
            }}
          >
            <div style={{
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '16px'
            }}>
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    style={{
                      display: 'block',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      fontWeight: 500,
                      textDecoration: 'none',
                      marginBottom: '8px',
                      backgroundColor: location.pathname === link.path ? '#EF4444' : 'transparent',
                      color: location.pathname === link.path ? 'white' : '#374151',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  backgroundColor: '#EF4444',
                  color: 'white',
                  padding: '14px 24px',
                  borderRadius: '9999px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  marginTop: '16px'
                }}
              >
                <MessageCircle size={18} />
                Let's Talk!
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .logo-text {
          display: none;
        }
        .desktop-nav {
          display: none !important;
        }
        .cta-button {
          display: none !important;
        }
        .mobile-menu-btn {
          display: flex !important;
        }

        @media (min-width: 640px) {
          .logo-text {
            display: block;
          }
          .cta-button {
            display: flex !important;
          }
        }

        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
