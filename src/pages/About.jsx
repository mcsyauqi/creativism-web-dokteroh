import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { team, values, story } from '../data/team';
import { stats } from '../data/clients';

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
      <div className="absolute top-40 right-10 w-60 h-60 bg-[#EF4444] rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-0 left-20 w-80 h-80 bg-[#3B82F6] rounded-full opacity-20 blur-3xl" />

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
            💊
          </motion.span>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-gray-900 mb-6">
            Meet Dokter Oh
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            The team behind your memorable events. We diagnose boring events and prescribe creativity!
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Story Section
function StorySection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="relative">
              {/* Main image placeholder */}
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Dokter Oh Team"
                  className="w-full h-[400px] sm:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#EF4444]/30 to-transparent" />
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 w-32 h-32 bg-[#FBBF24] rounded-2xl flex items-center justify-center shadow-xl"
              >
                <span className="font-heading text-4xl text-gray-900">5+</span>
                <span className="text-xs text-gray-700 ml-1">Years</span>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 w-28 h-28 bg-[#3B82F6] rounded-2xl flex items-center justify-center shadow-xl"
              >
                <span className="font-heading text-3xl text-white">200+</span>
                <span className="text-xs text-white/80 ml-1">Events</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Story content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 bg-[#EF4444]/10 px-4 py-2 rounded-full mb-6">
              <Heart className="text-[#EF4444]" size={18} />
              <span className="font-medium text-[#EF4444]">Our Story</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl text-gray-900 mb-4">
              {story.title}
            </h2>
            <p className="text-xl text-[#EF4444] font-medium mb-8">
              {story.subtitle}
            </p>

            <div className="space-y-6 text-gray-600 text-lg">
              {story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Stats Section
function StatsSection() {
  return (
    <section className="py-20 bg-[#EF4444]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="text-center"
            >
              <p className="font-heading text-5xl sm:text-6xl text-white mb-2">{stat.number}</p>
              <p className="text-white/80">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Team Section
function TeamSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-gray-900 mb-4">
            The Dream Team
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Meet the passionate people who make the magic happen
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((member, index) => (
            <motion.div
              key={member.id}
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative mb-6 overflow-hidden rounded-3xl">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Fun fact tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-3 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Fun fact:</span> {member.funFact}
                  </p>
                </motion.div>

                {/* Role badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#EF4444] text-white text-xs font-medium px-3 py-1 rounded-full">
                    {member.role}
                  </span>
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-heading text-xl text-gray-900 mb-1">{member.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{member.title}</p>
                <p className="text-gray-500 text-sm">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Values Section
function ValuesSection() {
  return (
    <section className="py-24 bg-gray-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FBBF24] rounded-full opacity-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#3B82F6] rounded-full opacity-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-white mb-4">
            Our Values
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center"
            >
              <span className="text-5xl block mb-4">{value.emoji}</span>
              <h3 className="font-heading text-xl text-white mb-3">{value.title}</h3>
              <p className="text-gray-400 text-sm">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Timeline Section
function TimelineSection() {
  const milestones = [
    { year: '2019', title: 'Dokter Oh Founded', description: 'Started with a dream to cure boring events' },
    { year: '2020', title: 'First 50 Events', description: 'Pivoted to virtual events during pandemic' },
    { year: '2021', title: 'Team Expansion', description: 'Grew to 10+ team members' },
    { year: '2022', title: '100+ Events Milestone', description: 'Celebrated our 100th event!' },
    { year: '2023', title: 'Major Clients', description: 'Started working with Fortune 500 companies' },
    { year: '2024', title: '200+ Events', description: 'And still counting!' },
  ];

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
            Our Journey
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From humble beginnings to where we are today
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#EF4444] via-[#FBBF24] to-[#3B82F6] hidden md:block" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                  <div className={`bg-white rounded-2xl p-6 shadow-lg inline-block ${
                    index % 2 === 0 ? 'md:ml-auto' : ''
                  }`}>
                    <span className="font-heading text-3xl text-[#EF4444]">{milestone.year}</span>
                    <h3 className="font-heading text-xl text-gray-900 mt-2">{milestone.title}</h3>
                    <p className="text-gray-600 mt-1">{milestone.description}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="w-6 h-6 bg-[#EF4444] rounded-full border-4 border-white shadow-lg relative z-10 hidden md:block" />

                <div className="flex-1 hidden md:block" />
              </motion.div>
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
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] rounded-[40px] p-12 sm:p-16 text-center overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/20 rounded-full translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10">
            <Sparkles className="w-16 h-16 text-gray-900/30 mx-auto mb-6" />
            <h2 className="font-heading text-4xl sm:text-5xl text-gray-900 mb-6">
              Want to Join the Team?
            </h2>
            <p className="text-gray-800 text-lg mb-10 max-w-xl mx-auto">
              We're always looking for passionate, creative people who want to cure boring events!
            </p>

            <a href="mailto:careers@dokteroh.id">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 hover:bg-gray-800 transition-colors mx-auto"
              >
                Say Hello
                <ArrowRight size={20} />
              </motion.button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main About Page
export default function About() {
  return (
    <main>
      <PageHeader />
      <StorySection />
      <StatsSection />
      <TeamSection />
      <ValuesSection />
      <TimelineSection />
      <CTASection />
    </main>
  );
}
