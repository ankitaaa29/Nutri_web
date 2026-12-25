import coupleYogaImg from '../assets/images/prog-couple-yoga.jpg';
import kidsYogaImg from '../assets/images/prog-kids-yoga.jpg';
import weightLossImg from '../assets/images/prog-weight-loss.jpg';
import dietImg from '../assets/images/prog-diet.jpg';
import therapeuticYogaImg from '../assets/images/prog-therapeutic-yoga.jpg';
import prenatalYogaImg from '../assets/images/prog-prenatal-yoga.jpg';
import testimonialAvatarImg from '../assets/images/testimonial-avatar.jpg';

import type {
  NavItem,
  OrganicProduct,
  Programme,
  Testimonial,
  WellnessPackage,
} from '../types/wellness';

export const SITE_CONTACT = {
  topBarPhone: '+91 (079) 4009090',
  topBarPhoneHref: '+91794009090',
  addressLines: [
    'Shop No. 1012, Laxmi Shivanand,',
    'Shyamal Cross Road, Anandnagar',
    'Ahmedabad - 380015',
  ],
  mobile: '+91 92656 47990',
  phone: '+91 79 4009 0900',
  email: 'info@nayatan.com',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT US', href: '#about' },
  { id: 'academy', label: 'ACADEMY', href: '#programmes' },
  { id: 'services', label: 'SERVICES', href: '#programmes' },
  { id: 'fitness', label: 'FITNESS SERVICES', href: '#programmes' },
  { id: 'spa', label: 'SPA', href: '#packages' },
  { id: 'certificates', label: 'CERTIFICATES', href: '#testimonials' },
  { id: 'career', label: 'CAREER', href: '#appointment' },
  { id: 'contact', label: 'CONTACT US', href: '#contact' },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT US', href: '#about' },
  { id: 'academy', label: 'ACADEMY', href: '#programmes' },
  { id: 'services', label: 'SERVICES', href: '#programmes' },
  { id: 'wellness', label: 'NAYATAN WELLNESS', href: '#about' },
  { id: 'fitness', label: 'FITNESS SERVICES', href: '#programmes' },
  { id: 'spa', label: 'SPA', href: '#packages' },
  { id: 'career', label: 'CAREER', href: '#appointment' },
  { id: 'contact', label: 'CONTACT US', href: '#contact' },
];

const LOREM_CARD_COPY =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.";

export const SPECIAL_PROGRAMMES: Programme[] = [
  {
    id: 'couple-yoga',
    title: 'COUPLE YOGA',
    footerLabel: 'Couple Yoga',
    description: LOREM_CARD_COPY,
    details:
      'Partnered breathwork, synchronized asanas, and mindful trust-building postures designed to deepen connection, balance, and shared calm.',
    duration: '60 Minutes / Session',
    schedule: 'Tue, Thu & Sat — Morning & Evening',
    image: coupleYogaImg,
    imageAlt: 'Couple practicing seated meditation pose on the beach',
  },
  {
    id: 'animal-yoga-kids',
    title: 'ANIMAL YOGA FOR KIDS',
    footerLabel: 'Animal Yoga For Kids',
    description: LOREM_CARD_COPY,
    details:
      'Playful animal-inspired yoga sequences, storytelling movement, and breathing games that nurture posture, focus, and confidence in children.',
    duration: '45 Minutes / Session',
    schedule: 'Mon, Wed & Fri — 4:30 PM',
    image: kidsYogaImg,
    imageAlt: 'Children sitting cross-legged in colorful shirts during kids yoga class',
  },
  {
    id: 'special-weight-loss',
    title: 'SPECIAL WEIGHT LOSS',
    footerLabel: 'Special Centre Weight Loss Programme',
    description: LOREM_CARD_COPY,
    details:
      'Dynamic vinyasa flows, core conditioning, metabolic pranayama, and sustainable lifestyle coaching tailored for healthy fat reduction.',
    duration: '75 Minutes / Session',
    schedule: 'Daily Morning & Evening Batches',
    image: weightLossImg,
    imageAlt: 'Woman measuring slender waist with white measuring tape',
  },
  {
    id: 'diet-suggestions',
    title: 'DIET SUGGESTIONS',
    footerLabel: 'Diet Suggestions',
    description: LOREM_CARD_COPY,
    details:
      'Individualized satvik nutrition plans, seasonal meal guidance, and mindful eating consultations aligned with your body constitution.',
    duration: '45 Minutes / Consultation',
    schedule: 'By Appointment — Mon to Sat',
    image: dietImg,
    imageAlt: 'Smiling woman enjoying a colorful bowl of fresh vegetable salad',
  },
  {
    id: 'therapeutic-yoga',
    title: 'THERAPEUTIC YOGA',
    footerLabel: 'Therapeutic Yoga',
    description: LOREM_CARD_COPY,
    details:
      'Gentle restorative and alignment-guided yoga therapy supporting spinal care, joint mobility, stress recovery, and chronic pain relief.',
    duration: '60 Minutes / Session',
    schedule: 'Guided Small Group & 1-on-1 Slots',
    image: therapeuticYogaImg,
    imageAlt: 'Yoga therapist guiding a practitioner through a supported bridge pose',
  },
  {
    id: 'prenatal-yoga',
    title: 'PRENATAL YOGA',
    footerLabel: 'Prenatal Yoga',
    description: LOREM_CARD_COPY,
    details:
      'Safe trimester-specific stretches, pelvic stability sequences, and calming breathing techniques designed for expecting mothers.',
    duration: '50 Minutes / Session',
    schedule: 'Mon, Wed & Sat — 10:00 AM',
    image: prenatalYogaImg,
    imageAlt: 'Two expecting mothers performing gentle seated side stretches on yoga mats',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    authorName: 'People Name',
    avatar: testimonialAvatarImg,
    avatarAlt: 'Portrait of satisfied Nayatan Wellness member',
  },
  {
    id: 'testimonial-2',
    quote:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    authorName: 'People Name',
    avatar: testimonialAvatarImg,
    avatarAlt: 'Portrait of satisfied Nayatan Wellness client',
  },
];

export const WELLNESS_PACKAGES: WellnessPackage[] = [
  {
    id: 'starter',
    name: 'Foundation Yoga',
    price: '₹2,499',
    billingCycle: 'month',
    features: [
      '3 guided yoga sessions per week',
      'Pranayama & meditation basics',
      'Posture assessment at onboarding',
    ],
  },
  {
    id: 'holistic',
    name: 'Holistic Wellness',
    price: '₹4,499',
    billingCycle: 'month',
    recommended: true,
    features: [
      'Unlimited daily yoga & fitness classes',
      'Personalized diet consultation',
      'Monthly body composition review',
      '1 restorative spa therapy session',
    ],
  },
  {
    id: 'therapeutic',
    name: 'Personal Therapy',
    price: '₹7,999',
    billingCycle: 'month',
    features: [
      '1-on-1 therapeutic yoga coaching',
      'Weekly nutritionist check-in',
      'Priority scheduling & custom home plan',
    ],
  },
];

export const ORGANIC_PRODUCTS: OrganicProduct[] = [
  {
    id: 'tulsi-green-tea',
    name: 'Organic Tulsi & Moringa Infusion',
    category: 'Herbal Tea',
    price: '₹340',
    description: 'Hand-picked sun-dried tulsi leaves blended with pure moringa for daily vitality.',
  },
  {
    id: 'abhyanga-oil',
    name: 'Cold-Pressed Sesame Abhyanga Oil',
    category: 'Ayurvedic Body Care',
    price: '₹520',
    description: 'Infused with ashwagandha and bala roots to nourish joints and calm the nervous system.',
  },
  {
    id: 'cork-yoga-mat',
    name: 'Natural Cork & Tree Rubber Yoga Mat',
    category: 'Yoga Essentials',
    price: '₹2,150',
    description: 'Eco-friendly non-slip antimicrobial mat crafted for daily studio and home practice.',
  },
];
