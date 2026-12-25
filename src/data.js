// Public address of the site, used for canonical URLs, the sitemap and social previews.
// When a custom domain is connected, set VITE_SITE_URL in Vercel (or change the fallback here).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://dentisty-by-diviya.vercel.app').replace(/\/$/, '')

export const CLINIC = {
  name: 'Dentistry by Divya',
  doctors: 'Dr. Divya', // as shown on the main pages
  doctor: 'Dr. Divya Malhotra', // full name, used for search engines and treatment pages
  qualification: 'BDS',
  street: '5/97 A, Bhawani Singh Lane, C-Scheme',
  city: 'Jaipur',
  region: 'Rajasthan',
  address: '5/97 A, Bhawani Singh Lane, C-Scheme, Jaipur',
  phone: '+91 96600 25726',
  phoneHref: 'tel:+919660025726',
  // Appointment requests are sent here via WhatsApp (digits only, with country code).
  whatsapp: '919660025726',
  email: 'dentistrybydivya1928@gmail.com',
  hours: 'Mon–Fri · 10:00 AM – 7:00 PM',
  // Hours for Google (structured data). Left empty until the clinic confirms them, because wrong
  // hours are worse than none. Example: ['Mo-Fr 10:00-13:00', 'Mo-Fr 17:00-19:00']
  openingHours: [],
  // Full URLs of the clinic's Google Business Profile, Instagram, Practo page, etc.
  profiles: [],
  mapsUrl: 'https://maps.google.com/?q=5%2F97+A+Bhawani+Singh+Lane+C-Scheme+Jaipur',
}

// Files live in public/images as <name>.webp (900px wide) and <name>-480.webp.
export const CLINIC_PHOTOS = [
  {
    name: 'dental-clinic-treatment-room-c-scheme-jaipur',
    alt: 'Treatment room with dental chair and consultation desk at Dentistry by Divya, C-Scheme, Jaipur',
  },
  {
    name: 'dental-chair-dentistry-by-divya-jaipur',
    alt: 'Blue dental chair and equipment in the treatment room at Dentistry by Divya',
  },
  {
    name: 'dental-clinic-waiting-area-jaipur',
    alt: 'Waiting area with chairs beside the reception desk at Dentistry by Divya, Jaipur',
  },
  {
    name: 'dental-clinic-reception-c-scheme-jaipur',
    alt: 'Reception desk with the Dentistry by Divya logo at the C-Scheme clinic',
  },
  {
    name: 'dentistry-by-divya-clinic-entrance-jaipur',
    alt: 'Entrance to Dentistry by Divya on Bhawani Singh Lane with a signboard listing dental treatments',
  },
  {
    name: 'dentist-at-work-dental-clinic-jaipur',
    alt: 'Dr. Divya Malhotra treating a patient in the dental chair at her Jaipur clinic',
  },
]

export const DOCTOR_PHOTO = {
  name: 'dr-divya-malhotra-dentist-jaipur',
  alt: 'Dr. Divya Malhotra, dentist in C-Scheme, Jaipur, seated at her consultation desk',
}

export const HERO_PHOTO = {
  name: 'dentist-treating-patient-jaipur',
  alt: 'Dr. Divya Malhotra examining a patient under the dental light at Dentistry by Divya, Jaipur',
}

// `home` is the longer copy used on the home page; `short` is used on /services.
// `slug` is the matching treatment page in services.js, which also supplies the photo.
export const SERVICES = [
  {
    title: 'Cosmetic Dentistry',
    slug: 'cosmetic-dentistry',
    home: "Enhance your smile's appearance with advanced aesthetic solutions tailored to your facial harmony.",
    short: "Enhance your smile's appearance with advanced aesthetic solutions tailored to your facial harmony.",
  },
  {
    title: 'Preventive & Restorative Care',
    slug: 'teeth-cleaning-fillings',
    home: 'From cleanings to fillings — we focus on prevention first, and precision when restoration is needed.',
    short: 'From cleanings to fillings — prevention first, precision when restoration is needed.',
  },
  {
    title: 'Child Dentistry',
    slug: 'child-dentistry',
    home: 'Gentle, fun, and fear-free dental care for kids — helping them build lifelong healthy habits.',
    short: 'Gentle, fun, and fear-free dental care for kids — building lifelong healthy habits.',
  },
  {
    title: 'Root Canal Treatment',
    slug: 'root-canal-treatment',
    home: 'Save your natural tooth with our gentle, anesthesia-assisted, pain-free root canal procedures.',
    short: 'Save your natural tooth with our gentle, anesthesia-assisted, pain-free procedures.',
  },
  {
    title: 'Biomimetic Dentistry',
    slug: 'biomimetic-dentistry',
    home: 'Preserve your natural tooth structure with cutting-edge, minimally invasive techniques inspired by nature.',
    short: 'Preserve your natural tooth structure with cutting-edge, minimally invasive techniques.',
  },
  {
    title: 'Smile Makeovers',
    slug: 'smile-makeover-veneers',
    home: 'Transform your smile with custom-designed veneers, crowns, and dentures that look and feel completely natural.',
    short: 'Custom-designed veneers, crowns, and dentures that look and feel natural.',
  },
  {
    title: 'Orthodontic Braces & Clear Aligners',
    slug: 'braces-clear-aligners',
    short: 'Straighten your teeth with aesthetic braces or near-invisible clear aligners.',
  },
  {
    title: 'Dental Implants',
    slug: 'dental-implants',
    short: 'Durable, natural-looking replacements for missing teeth.',
  },
  {
    title: 'Full Mouth Rehabilitation',
    slug: 'dentures-full-mouth-rehabilitation',
    short: 'Comprehensive treatment plans that restore function, aesthetics, and balance to your entire mouth.',
  },
  {
    title: 'Wisdom Tooth Extraction',
    slug: 'wisdom-tooth-extraction',
    short: 'Safe, comfortable extractions to relieve pain and prevent future problems.',
  },
  {
    title: 'Teeth Whitening',
    slug: 'teeth-whitening',
    short: 'In-clinic or take-home whitening for a brighter smile that lasts.',
  },
]

export const TESTIMONIALS = [
  {
    title: 'Wonderful Experience!',
    quote:
      "Dentistry by Divya is unlike any dental clinic I've been to. Dr. Divya and the team made me feel so comfortable, and my smile has never looked better!",
    name: 'Riya S.',
  },
  {
    title: 'Highly Recommended!',
    quote:
      'From the moment I walked in, the atmosphere was warm and welcoming. The treatment was precise, pain-free, and personalized. I actually look forward to my visits!',
    name: 'Amit K.',
  },
  {
    title: 'Amazing Experience!',
    quote:
      'Dr. Divya truly creates a personal experience for your teeth. Every step was explained, and I felt confident throughout my smile makeover.',
    name: 'Sneha P.',
  },
]
