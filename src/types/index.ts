// =============================================
// Core Data Types
// =============================================

export interface GalleryImage {
  id: string;
  title: string;
  category: string;
  image_url: string;
  thumbnail_url: string | null;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface PackageFeature {
  text: string;
  included: boolean;
}

export interface Package {
  id: string;
  name: string;
  tagline: string;
  price: string;
  price_period: string;
  description: string;
  features: PackageFeature[];
  is_featured: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image_url: string | null;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: string;
  updated_at: string;
}

// =============================================
// Settings Keys
// =============================================

export type SettingKey =
  | 'hero_heading'
  | 'hero_subheading'
  | 'hero_image'
  | 'hero_cta_text'
  | 'about_title'
  | 'about_description'
  | 'about_image'
  | 'about_years'
  | 'about_sessions'
  | 'about_satisfaction'
  | 'contact_phone'
  | 'contact_email'
  | 'contact_whatsapp'
  | 'contact_address'
  | 'contact_map_embed'
  | 'contact_hours'
  | 'social_instagram'
  | 'social_facebook'
  | 'social_pinterest'
  | 'social_youtube'
  | 'brand_logo'
  | 'brand_favicon'
  | 'brand_primary_color'
  | 'brand_footer_text';

// =============================================
// Gallery Categories
// =============================================

export const GALLERY_CATEGORIES = [
  'all',
  'weddings',
  'portraits',
  'family',
  'maternity',
  'fashion',
  'events',
  'commercial',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

// =============================================
// Service Types
// =============================================

export interface Service {
  name: string;
  description: string;
  price: string;
  icon: string;
}

export const SERVICES: Service[] = [
  { name: 'Wedding Photography', description: 'Full-day coverage of your special day with cinematic storytelling and timeless elegance.', price: '₹1,50,000', icon: 'heart' },
  { name: 'Pre-Wedding Shoots', description: 'Creative couple sessions at stunning locations to celebrate your love story before the big day.', price: '₹45,000', icon: 'calendar' },
  { name: 'Portrait Sessions', description: 'Professional headshots and creative portraits that capture your personality with stunning clarity.', price: '₹15,000', icon: 'user' },
  { name: 'Family Photography', description: 'Heartfelt family sessions that preserve the love and connection between generations.', price: '₹25,000', icon: 'users' },
  { name: 'Maternity Photography', description: 'Beautiful, empowering sessions celebrating the journey into motherhood with grace and artistry.', price: '₹20,000', icon: 'sparkles' },
  { name: 'Baby Photography', description: 'Tender, delicate newborn and baby sessions capturing those fleeting first moments of life.', price: '₹15,000', icon: 'smile' },
  { name: 'Fashion Photography', description: 'High-end editorial and lookbook shoots for designers, brands, and creative portfolios.', price: '₹35,000', icon: 'palette' },
  { name: 'Event Coverage', description: 'Professional documentation of corporate events, galas, conferences, and private celebrations.', price: '₹40,000', icon: 'bar-chart' },
  { name: 'Product Photography', description: 'Commercial product imagery that elevates your brand and drives engagement across all platforms.', price: '₹25,000', icon: 'briefcase' },
  { name: 'Corporate Photography', description: 'Professional corporate headshots, team photos, and office environment imagery for your business.', price: '₹20,000', icon: 'building' },
];

// =============================================
// FAQ Data
// =============================================

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_DATA: FAQItem[] = [
  { question: 'How do I book a session?', answer: 'Simply click the "Book a Session" button anywhere on our site to reach us on WhatsApp. Share your preferred date, session type, and any questions — we\'ll respond with availability and next steps within 24 hours.' },
  { question: 'How long until I receive my photos?', answer: 'Delivery times depend on your package: Basic (2 weeks), Premium (10 days), and Luxury (7 days priority). Wedding galleries may take up to 4 weeks due to the volume of images. Rush delivery is available upon request.' },
  { question: 'Can I reschedule my session?', answer: 'Yes! We understand life happens. Sessions can be rescheduled up to 48 hours before your booking at no extra charge. Rescheduling within 48 hours may incur a small fee. Weather-related outdoor rescheduling is always free.' },
  { question: 'Do you travel for shoots?', answer: 'Absolutely! We love destination shoots. Local sessions within 30 miles are included in our packages. For destinations beyond that, we charge a travel fee covering transportation and accommodation. Contact us for a custom quote.' },
  { question: 'What should I wear to my session?', answer: 'We provide a detailed styling guide after booking. Generally, we recommend solid colors, layered textures, and outfits that reflect your personality. Avoid busy patterns and logos. Our creative team is happy to help with wardrobe selection.' },
  { question: 'Are raw/unedited photos included?', answer: 'We deliver only fully edited, professionally retouched images. Raw files are not included as they don\'t represent our artistic vision. However, raw file packages can be purchased separately for an additional fee if needed.' },
];

// =============================================
// Form Types
// =============================================

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

// =============================================
// Dashboard Stats
// =============================================

export interface DashboardStats {
  totalPhotos: number;
  totalPackages: number;
  totalTestimonials: number;
}
