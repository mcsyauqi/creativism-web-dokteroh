import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  Instagram,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  CheckCircle2
} from 'lucide-react';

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
      <div className="absolute top-40 right-20 w-60 h-60 bg-[#3B82F6] rounded-full opacity-20 blur-3xl" />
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
            📞
          </motion.span>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-gray-900 mb-6">
            Let's Create Something!
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Got an event in mind? We're all ears! Reach out and let's discuss how we can make your event memorable.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Quick Contact
function QuickContact() {
  const contacts = [
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      subtitle: 'Fastest response!',
      value: '0812-DOKTEROH',
      href: 'https://wa.me/6281234567890',
      color: '#25D366',
      bgColor: '#25D36615'
    },
    {
      icon: Mail,
      title: 'Email',
      subtitle: 'For formal inquiries',
      value: 'hello@dokteroh.id',
      href: 'mailto:hello@dokteroh.id',
      color: '#EF4444',
      bgColor: '#EF444415'
    },
    {
      icon: Instagram,
      title: 'Instagram DM',
      subtitle: 'Slide into our DMs',
      value: '@dokter.oh',
      href: 'https://instagram.com/dokter.oh',
      color: '#E1306C',
      bgColor: '#E1306C15'
    }
  ];

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl text-gray-900 mb-2">Quick Contact</h2>
          <p className="text-gray-600">Choose your preferred way to reach us</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <motion.a
                key={contact.title}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-3xl p-8 shadow-lg text-center group"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: contact.bgColor }}
                >
                  <Icon size={32} style={{ color: contact.color }} />
                </div>
                <h3 className="font-heading text-xl text-gray-900 mb-1">{contact.title}</h3>
                <p className="text-gray-500 text-sm mb-3">{contact.subtitle}</p>
                <p className="font-medium" style={{ color: contact.color }}>{contact.value}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Contact Form
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    eventType: '',
    attendees: '',
    eventDate: '',
    budget: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const eventTypes = [
    'Corporate Gathering',
    'Team Building',
    'Workshop/Seminar',
    'Product Launch',
    'Brand Activation',
    'Community Event',
    'Other'
  ];

  const budgetRanges = [
    'Under Rp 25 juta',
    'Rp 25-50 juta',
    'Rp 50-100 juta',
    'Rp 100-200 juta',
    'Above Rp 200 juta',
    'Not sure yet'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally send the data to a server
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-12 text-center shadow-xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </motion.div>
        <h3 className="font-heading text-3xl text-gray-900 mb-4">Thank You!</h3>
        <p className="text-gray-600 mb-6">
          We've received your inquiry and will get back to you within 24 hours.
          In the meantime, feel free to reach us on WhatsApp for faster response!
        </p>
        <motion.a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-medium hover:bg-green-600 transition-colors"
        >
          <MessageCircle size={20} />
          Chat on WhatsApp
        </motion.a>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl"
    >
      <h3 className="font-heading text-2xl text-gray-900 mb-8">Request a Quote</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all"
            placeholder="John Doe"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all"
            placeholder="john@company.com"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone/WhatsApp *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all"
            placeholder="0812-3456-7890"
          />
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company/Organization
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all"
            placeholder="PT Example Indonesia"
          />
        </div>

        {/* Event Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Type *
          </label>
          <select
            name="eventType"
            required
            value={formData.eventType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all bg-white"
          >
            <option value="">Select event type</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Attendees */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estimated Attendees
          </label>
          <input
            type="text"
            name="attendees"
            value={formData.attendees}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all"
            placeholder="e.g., 100-200 people"
          />
        </div>

        {/* Event Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Planned Event Date
          </label>
          <input
            type="date"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all"
          />
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Budget Range
          </label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all bg-white"
          >
            <option value="">Select budget range</option>
            {budgetRanges.map((budget) => (
              <option key={budget} value={budget}>{budget}</option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tell Us About Your Event
          </label>
          <textarea
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/20 outline-none transition-all resize-none"
            placeholder="Share your event vision, goals, or any specific requirements..."
          />
        </div>
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-8 btn-primary flex items-center justify-center gap-2 py-4 text-lg"
      >
        <Send size={20} />
        Get Your Quote
      </motion.button>

      <p className="text-center text-gray-500 text-sm mt-4">
        We'll get back to you within 24 hours. For urgent inquiries, WhatsApp us!
      </p>
    </motion.form>
  );
}

// Contact Info Sidebar
function ContactInfo() {
  return (
    <div className="space-y-8">
      {/* Office Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gray-900 rounded-3xl p-8 text-white"
      >
        <h3 className="font-heading text-2xl mb-6">Visit Our Office</h3>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="text-[#EF4444]" />
            </div>
            <div>
              <p className="font-medium">Address</p>
              <p className="text-gray-400 text-sm">
                Jl. Creative No. 123<br />
                Jakarta Selatan, 12345<br />
                Indonesia
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Clock className="text-[#FBBF24]" />
            </div>
            <div>
              <p className="font-medium">Office Hours</p>
              <p className="text-gray-400 text-sm">
                Monday - Friday: 9AM - 6PM<br />
                Saturday: 10AM - 3PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Phone className="text-[#3B82F6]" />
            </div>
            <div>
              <p className="font-medium">Phone</p>
              <p className="text-gray-400 text-sm">
                +62 812-DOKTEROH<br />
                +62 21-1234-5678
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="bg-[#FBBF24]/10 rounded-3xl p-8"
      >
        <h3 className="font-heading text-xl text-gray-900 mb-4">Quick Tips</h3>
        <ul className="space-y-3 text-gray-700 text-sm">
          <li className="flex items-start gap-2">
            <span className="text-[#FBBF24]">•</span>
            Best to reach out at least 1 month before your event
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FBBF24]">•</span>
            Have a rough idea of your budget and attendees
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FBBF24]">•</span>
            Share your vision, we love creative challenges!
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#FBBF24]">•</span>
            WhatsApp is fastest for urgent inquiries
          </li>
        </ul>
      </motion.div>

      {/* Map placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="rounded-3xl overflow-hidden h-64"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.29352718072!2d106.7588354!3d-6.2297419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sus!4v1699000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Office Location"
        />
      </motion.div>
    </div>
  );
}

// Contact Section
function ContactSection() {
  return (
    <section className="py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          {/* Sidebar */}
          <div>
            <ContactInfo />
          </div>
        </div>
      </div>
    </section>
  );
}

// Main Contact Page
export default function Contact() {
  return (
    <main>
      <PageHeader />
      <QuickContact />
      <ContactSection />
    </main>
  );
}
