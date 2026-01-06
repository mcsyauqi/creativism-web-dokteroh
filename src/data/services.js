import { Briefcase, Users, BookOpen, Rocket, Building2, PartyPopper, GraduationCap, Megaphone } from 'lucide-react';

export const services = [
  {
    id: 'corporate',
    title: 'Corporate Events',
    tagline: 'Work Hard, Party Harder',
    icon: Briefcase,
    emoji: '💼🎉',
    color: '#EF4444',
    description: 'Corporate doesn\'t have to be boring. We add creative elements while maintaining professionalism.',
    offerings: [
      'Annual Gathering & Gala Dinner',
      'Town Hall & All-Hands Meeting',
      'Team Building (Indoor & Outdoor)',
      'Award Ceremony',
      'Retirement & Farewell Party',
      'Company Anniversary'
    ],
    priceRange: 'Mulai dari Rp 50 juta',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop'
  },
  {
    id: 'community',
    title: 'Community Gatherings',
    tagline: 'Bringing People Together',
    icon: Users,
    emoji: '✨',
    color: '#FBBF24',
    description: 'Understanding community culture and creating events that resonate with your tribe.',
    offerings: [
      'Community Meetups',
      'Festival & Bazaar',
      'Reunion Events',
      'Club/Association Events',
      'Fan Gatherings',
      'Religious/Cultural Celebrations'
    ],
    priceRange: 'Mulai dari Rp 30 juta',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=600&fit=crop'
  },
  {
    id: 'workshop',
    title: 'Workshops & Seminars',
    tagline: 'Learning, But Make It Fun',
    icon: BookOpen,
    emoji: '📚',
    color: '#3B82F6',
    description: 'Interactive, engaging formats that maximize learning retention and participation.',
    offerings: [
      'Educational Workshops',
      'Skill-Based Training Events',
      'Seminars & Conferences',
      'Webinars (Full production)',
      'Certification Events'
    ],
    priceRange: 'Mulai dari Rp 25 juta',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop'
  },
  {
    id: 'brand',
    title: 'Brand Activations',
    tagline: 'Make Your Brand Unforgettable',
    icon: Rocket,
    emoji: '🚀',
    color: '#10B981',
    description: 'Creating Instagram-worthy moments that amplify brand awareness and engagement.',
    offerings: [
      'Product Launch Events',
      'Pop-Up Experiences',
      'Sampling Events',
      'Influencer/Media Events',
      'Roadshows'
    ],
    priceRange: 'Custom based on scope',
    image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&h=600&fit=crop'
  }
];

export const process = [
  {
    step: 1,
    title: 'Discovery Call',
    description: 'Kita ngobrol santai tentang event impianmu. Goals apa? Budget berapa? Kapan?',
    icon: '📞'
  },
  {
    step: 2,
    title: 'Concept Development',
    description: 'Tim creative kami brainstorm dan bikin konsep yang fresh sesuai objectives.',
    icon: '💡'
  },
  {
    step: 3,
    title: 'Proposal & Quote',
    description: 'Kamu terima detailed proposal dengan breakdown budget yang transparan.',
    icon: '📋'
  },
  {
    step: 4,
    title: 'Production',
    description: 'Eksekusi time! Tim kami handle semua dari A-Z biar kamu tinggal enjoy.',
    icon: '🎬'
  },
  {
    step: 5,
    title: 'Post-Event',
    description: 'Report lengkap, dokumentasi, dan learnings untuk event berikutnya.',
    icon: '📊'
  }
];

export const homeServices = [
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
