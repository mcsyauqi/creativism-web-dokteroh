import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { packages } from '../data/packages';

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
      <div className="absolute top-40 left-20 w-60 h-60 bg-[#FBBF24] rounded-full opacity-20 blur-3xl" />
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
            💰
          </motion.span>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-gray-900 mb-6">
            Event Packages
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Transparent pricing untuk common event types. Pick a package atau customize sesuai kebutuhan.
            No hidden fees, no surprises!
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Package Card
function PackageCard({ pkg, index }) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -10 }}
      className={`relative bg-white rounded-3xl overflow-hidden shadow-xl ${
        pkg.popular ? 'ring-4 ring-[#EF4444]' : ''
      }`}
    >
      {/* Popular badge */}
      {pkg.popular && (
        <div className="absolute top-0 right-0">
          <div className="bg-[#EF4444] text-white px-4 py-2 text-sm font-medium">
            <Sparkles className="inline w-4 h-4 mr-1" />
            Most Popular
          </div>
        </div>
      )}

      {/* Header */}
      <div
        className="p-8 text-center"
        style={{ backgroundColor: `${pkg.color}10` }}
      >
        <span className="text-5xl block mb-4">{pkg.emoji}</span>
        <h3 className="font-heading text-2xl text-gray-900 mb-2">{pkg.name}</h3>
        <p className="text-gray-600 text-sm">{pkg.tagline}</p>
      </div>

      {/* Price */}
      <div className="px-8 py-6 border-b border-gray-100 text-center">
        <p className="text-sm text-gray-500 mb-1">{pkg.priceNote}</p>
        <p className="font-heading text-3xl" style={{ color: pkg.color }}>{pkg.price}</p>
        <p className="text-gray-600 text-sm mt-2">{pkg.forEvent}</p>
      </div>

      {/* Features */}
      <div className="p-8">
        <p className="font-medium text-gray-900 mb-4">What's included:</p>
        <ul className="space-y-3">
          {pkg.includes.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3"
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ backgroundColor: `${pkg.color}20` }}
              >
                <Check size={12} style={{ color: pkg.color }} />
              </div>
              <span className="text-gray-600 text-sm">{item}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="p-8 pt-0">
        <Link to="/contact">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 rounded-full font-semibold transition-all flex items-center justify-center gap-2"
            style={{
              backgroundColor: pkg.popular ? pkg.color : 'transparent',
              color: pkg.popular ? 'white' : pkg.color,
              border: pkg.popular ? 'none' : `2px solid ${pkg.color}`
            }}
          >
            Choose Package
            <ArrowRight size={18} />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}

// Packages Grid
function PackagesGrid() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {packages.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 bg-white inline-block px-6 py-3 rounded-full shadow-sm">
            <span className="font-medium">Note:</span> All packages customizable. Let's talk about your specific needs!
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Comparison Table
function ComparisonSection() {
  const features = [
    { name: 'Concept Development', workshop: true, teambuilding: true, gathering: true, grand: true },
    { name: 'Venue Coordination', workshop: true, teambuilding: true, gathering: true, grand: true },
    { name: 'Custom Activities/Games', workshop: false, teambuilding: true, gathering: true, grand: true },
    { name: 'Entertainment', workshop: false, teambuilding: false, gathering: true, grand: true },
    { name: 'Full Production Team', workshop: false, teambuilding: false, gathering: false, grand: true },
    { name: 'Dedicated PM', workshop: false, teambuilding: false, gathering: false, grand: true },
    { name: 'Photo Documentation', workshop: true, teambuilding: true, gathering: true, grand: true },
    { name: 'Video Documentation', workshop: false, teambuilding: true, gathering: true, grand: true },
    { name: 'Rehearsals', workshop: false, teambuilding: false, gathering: false, grand: true },
    { name: 'Post-Event Report', workshop: false, teambuilding: false, gathering: false, grand: true },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-gray-900 mb-4">
            Compare Packages
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            See what's included in each package at a glance
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-4 px-4 text-left font-medium text-gray-900">Features</th>
                {packages.map((pkg) => (
                  <th key={pkg.id} className="py-4 px-4 text-center">
                    <span className="text-2xl block mb-1">{pkg.emoji}</span>
                    <span className="font-heading text-sm" style={{ color: pkg.color }}>{pkg.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-4 px-4 text-gray-700">{feature.name}</td>
                  <td className="py-4 px-4 text-center">
                    {feature.workshop ? (
                      <Check className="w-5 h-5 text-[#3B82F6] mx-auto" />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {feature.teambuilding ? (
                      <Check className="w-5 h-5 text-[#10B981] mx-auto" />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {feature.gathering ? (
                      <Check className="w-5 h-5 text-[#EF4444] mx-auto" />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {feature.grand ? (
                      <Check className="w-5 h-5 text-[#FBBF24] mx-auto" />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

// Custom Package Section
function CustomSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gray-900 rounded-[40px] p-12 sm:p-16 overflow-hidden"
        >
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#EF4444] rounded-full opacity-20 translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#FBBF24] rounded-full opacity-20 -translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
            {/* Content */}
            <div className="lg:w-1/2">
              <h2 className="font-heading text-4xl sm:text-5xl text-white mb-6">
                Need Something Custom?
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Setiap event unique. Kalau package di atas belum fit, kita bisa custom sesuai kebutuhan dan budget kamu.
                Reach out dan let's discuss!
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="text-[#10B981] flex-shrink-0" />
                  <span className="text-gray-300">Free consultation call</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="text-[#10B981] flex-shrink-0" />
                  <span className="text-gray-300">Transparent pricing breakdown</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="text-[#10B981] flex-shrink-0" />
                  <span className="text-gray-300">Flexible payment terms</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary flex items-center gap-2"
                  >
                    Request Custom Quote
                    <ArrowRight size={18} />
                  </motion.button>
                </Link>
                <motion.a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-500 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-green-600 transition-colors"
                >
                  <MessageCircle size={18} />
                  WhatsApp Us
                </motion.a>
              </div>
            </div>

            {/* Illustration */}
            <div className="lg:w-1/2">
              <div className="relative">
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-48 h-48 bg-[#EF4444] rounded-3xl mx-auto transform rotate-6"
                />
                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="w-40 h-40 bg-[#FBBF24] rounded-3xl absolute top-20 left-10 transform -rotate-12"
                />
                <motion.div
                  animate={{ y: [-5, 15, -5] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="w-32 h-32 bg-[#3B82F6] rounded-3xl absolute top-10 right-10 transform rotate-12"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl">🎨</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const faqs = [
    {
      q: "Apa yang tidak termasuk dalam harga?",
      a: "Harga belum termasuk venue rental, catering, dan transportation. Tapi tenang, kita bisa bantu coordinate dan negotiate untuk dapetin best deals!"
    },
    {
      q: "Bagaimana sistem pembayaran?",
      a: "Biasanya 50% di awal sebagai booking fee, 50% sisanya sebelum hari H event. Untuk event besar, bisa kita discuss payment term yang lebih flexible."
    },
    {
      q: "Berapa lama lead time yang dibutuhkan?",
      a: "Idealnya minimal 1 bulan untuk event kecil, 2-3 bulan untuk event besar. Tapi kita juga bisa handle urgent events dengan additional rush fee."
    },
    {
      q: "Bisa handle event di luar Jakarta?",
      a: "Tentu! Kita sudah handle events di berbagai kota. Additional travel & accommodation cost akan diinformasikan di proposal."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600">
            Common questions about our packages
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6"
            >
              <h3 className="font-heading text-lg text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-gray-600">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Main Packages Page
export default function Packages() {
  return (
    <main>
      <PageHeader />
      <PackagesGrid />
      <ComparisonSection />
      <CustomSection />
      <FAQSection />
    </main>
  );
}
