export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Programme {
  id: string;
  title: string;
  footerLabel: string;
  description: string;
  details: string;
  duration: string;
  schedule: string;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  avatar: string;
  avatarAlt: string;
}

export interface WellnessPackage {
  id: string;
  name: string;
  price: string;
  billingCycle: string;
  features: string[];
  recommended?: boolean;
}

export interface OrganicProduct {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
}

export interface AppointmentFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type ModalType = 'about' | 'packages' | 'store' | 'programme' | null;
