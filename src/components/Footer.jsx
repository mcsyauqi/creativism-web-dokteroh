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
    <footer style={{
      backgroundColor: '#111827',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative elements */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '160px',
        height: '160px',
        backgroundColor: '#EF4444',
        borderRadius: '50%',
        opacity: 0.1,
        transform: 'translate(-50%, -50%)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '240px',
        height: '240px',
        backgroundColor: '#FBBF24',
        borderRadius: '50%',
        opacity: 0.1,
        transform: 'translate(50%, 50%)'
      }} />

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 16px',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Main Footer */}
        <div className="footer-grid" style={{
          padding: '64px 0',
          display: 'grid',
          gap: '48px'
        }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '16px',
              textDecoration: 'none'
            }}>
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: '#EF4444',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span className="font-heading" style={{ color: 'white', fontSize: '20px' }}>Oh!</span>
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
              </div>
              <span className="font-heading" style={{ fontSize: '24px', color: 'white' }}>Dokter Oh</span>
            </Link>
            <p style={{
              color: '#9ca3af',
              fontSize: '14px',
              marginBottom: '24px',
              lineHeight: 1.6
            }}>
              We Cure Boring Events! Event organizer yang bikin gathering, workshop, dan corporate event jadi memorable.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <motion.a
                href="https://instagram.com/dokter.oh"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="mailto:hello@dokteroh.id"
                whileHover={{ scale: 1.1, rotate: -5 }}
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#EF4444',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}
              >
                <Mail size={20} />
              </motion.a>
              <motion.a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#22c55e',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}
              >
                <Phone size={20} />
              </motion.a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading" style={{
              fontSize: '20px',
              marginBottom: '16px',
              color: '#FBBF24'
            }}>Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {footerLinks.services.map((link) => (
                <li key={link.path} style={{ marginBottom: '12px' }}>
                  <Link
                    to={link.path}
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '14px',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading" style={{
              fontSize: '20px',
              marginBottom: '16px',
              color: '#FBBF24'
            }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {footerLinks.company.map((link) => (
                <li key={link.path} style={{ marginBottom: '12px' }}>
                  <Link
                    to={link.path}
                    style={{
                      color: '#9ca3af',
                      textDecoration: 'none',
                      fontSize: '14px',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading" style={{
              fontSize: '20px',
              marginBottom: '16px',
              color: '#FBBF24'
            }}>Contact Us</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                marginBottom: '16px'
              }}>
                <Phone size={18} style={{ color: '#EF4444', marginTop: '4px', flexShrink: 0 }} />
                <div>
                  <p style={{ color: 'white', fontWeight: 500, marginBottom: '4px' }}>WhatsApp</p>
                  <a href="https://wa.me/6281234567890" style={{
                    color: '#9ca3af',
                    fontSize: '14px',
                    textDecoration: 'none'
                  }}>
                    0812-DOKTEROH
                  </a>
                </div>
              </li>
              <li style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                marginBottom: '16px'
              }}>
                <Mail size={18} style={{ color: '#EF4444', marginTop: '4px', flexShrink: 0 }} />
                <div>
                  <p style={{ color: 'white', fontWeight: 500, marginBottom: '4px' }}>Email</p>
                  <a href="mailto:hello@dokteroh.id" style={{
                    color: '#9ca3af',
                    fontSize: '14px',
                    textDecoration: 'none'
                  }}>
                    hello@dokteroh.id
                  </a>
                </div>
              </li>
              <li style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}>
                <MapPin size={18} style={{ color: '#EF4444', marginTop: '4px', flexShrink: 0 }} />
                <div>
                  <p style={{ color: 'white', fontWeight: 500, marginBottom: '4px' }}>Office</p>
                  <p style={{ color: '#9ca3af', fontSize: '14px' }}>
                    Jakarta, Indonesia
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom" style={{
          padding: '24px 0',
          borderTop: '1px solid #1f2937',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          <p style={{ color: '#9ca3af', fontSize: '14px' }}>
            © 2024 Dokter Oh. All rights reserved.
          </p>
          <p style={{
            color: '#9ca3af',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            Created with <Heart size={14} style={{ color: '#EF4444', fill: '#EF4444' }} /> by{' '}
            <a href="https://creativism.id" target="_blank" rel="noopener noreferrer" style={{
              color: '#FBBF24',
              textDecoration: 'none'
            }}>
              Creativism
            </a>
          </p>
        </div>
      </div>

      <style>{`
        .footer-grid {
          grid-template-columns: 1fr;
        }
        .footer-bottom {
          flex-direction: column;
          text-align: center;
        }
        @media (min-width: 640px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .footer-bottom {
            flex-direction: row;
            text-align: left;
          }
        }
        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
