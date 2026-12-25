import { CLINIC, CLINIC_PHOTOS, DOCTOR_PHOTO, HERO_PHOTO, SITE_URL } from './data.js'
import { SERVICES } from './services.js'

export const abs = (path) => SITE_URL + path
const imageUrl = (name) => abs(`/images/${name}.webp`)

const CLINIC_ID = abs('/#clinic')
const DOCTOR_ID = abs('/#dr-divya-malhotra')

const clinicSchema = {
  '@type': 'Dentist',
  '@id': CLINIC_ID,
  name: CLINIC.name,
  url: abs('/'),
  logo: abs('/images/dentistry-by-divya-logo.png'),
  image: [CLINIC_PHOTOS[3], CLINIC_PHOTOS[0], CLINIC_PHOTOS[4]].map((p) => imageUrl(p.name)),
  description: 'Dental clinic in C-Scheme, Jaipur led by Dr. Divya Malhotra (BDS).',
  telephone: CLINIC.phone.replace(/\s/g, ''),
  email: CLINIC.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: CLINIC.street,
    addressLocality: CLINIC.city,
    addressRegion: CLINIC.region,
    addressCountry: 'IN',
  },
  hasMap: CLINIC.mapsUrl,
  areaServed: { '@type': 'City', name: CLINIC.city },
  founder: { '@id': DOCTOR_ID },
  availableService: SERVICES.map((s) => ({
    '@type': 'MedicalProcedure',
    name: s.title,
    url: abs(`/services/${s.slug}`),
  })),
  ...(CLINIC.openingHours.length && { openingHours: CLINIC.openingHours }),
  ...(CLINIC.profiles.length && { sameAs: CLINIC.profiles }),
}

const doctorSchema = {
  '@type': 'Person',
  '@id': DOCTOR_ID,
  name: CLINIC.doctor,
  jobTitle: 'Dentist',
  honorificSuffix: CLINIC.qualification,
  image: imageUrl(DOCTOR_PHOTO.name),
  url: abs('/about-us'),
  worksFor: { '@id': CLINIC_ID },
}

const websiteSchema = {
  '@type': 'WebSite',
  '@id': abs('/#website'),
  url: abs('/'),
  name: CLINIC.name,
  inLanguage: 'en-IN',
  publisher: { '@id': CLINIC_ID },
}

const faqSchema = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})

const breadcrumbSchema = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: abs(path),
  })),
})

const PAGES = {
  '/': {
    title: 'Dentist in C-Scheme, Jaipur | Dentistry by Divya',
    description:
      'Dental clinic in C-Scheme, Jaipur led by Dr. Divya Malhotra (BDS). Root canals, implants, braces, cleaning and whitening. Call or WhatsApp to book.',
    images: [HERO_PHOTO, ...CLINIC_PHOTOS, DOCTOR_PHOTO],
    schema: [],
  },
  '/about-us': {
    title: 'Dr. Divya Malhotra, Dentist in Jaipur | Dentistry by Divya',
    description:
      'Meet Dr. Divya Malhotra (BDS), the dentist behind Dentistry by Divya in C-Scheme, Jaipur. See the clinic and how we approach your dental care.',
    images: [DOCTOR_PHOTO, CLINIC_PHOTOS[0], CLINIC_PHOTOS[3]],
    schema: [breadcrumbSchema([['Home', '/'], ['About', '/about-us']])],
  },
  '/services': {
    title: 'Dental Treatments in Jaipur | Dentistry by Divya',
    description:
      'Dental treatments in C-Scheme, Jaipur: root canal, implants, braces, aligners, cleaning, whitening, veneers, dentures and child dentistry. Compare options.',
    images: SERVICES.map((s) => ({ name: s.image, alt: s.alt })),
    schema: [breadcrumbSchema([['Home', '/'], ['Services', '/services']])],
  },
  '/contact-us': {
    title: 'Contact & Book a Dentist in Jaipur | Dentistry by Divya',
    description:
      'Book a dental appointment at 5/97 A, Bhawani Singh Lane, C-Scheme, Jaipur. Call or WhatsApp +91 96600 25726, or send a request online.',
    images: [CLINIC_PHOTOS[4]],
    schema: [breadcrumbSchema([['Home', '/'], ['Contact', '/contact-us']])],
  },
}

for (const s of SERVICES) {
  const path = `/services/${s.slug}`
  PAGES[path] = {
    title: s.metaTitle,
    description: s.metaDescription,
    images: [{ name: s.image, alt: s.alt }],
    schema: [
      {
        '@type': 'Service',
        name: `${s.title} in Jaipur`,
        serviceType: s.title,
        description: s.metaDescription,
        url: abs(path),
        image: imageUrl(s.image),
        provider: { '@id': CLINIC_ID },
        areaServed: { '@type': 'City', name: CLINIC.city },
      },
      faqSchema(s.faqs.map(([q, a]) => ({ q, a }))),
      breadcrumbSchema([['Home', '/'], ['Services', '/services'], [s.title, path]]),
    ],
  }
}

export const PATHS = Object.keys(PAGES)

export const normalisePath = (pathname) => pathname.replace(/\/+$/, '') || '/'

export function getSeo(pathname) {
  const path = normalisePath(pathname)
  const page = PAGES[path]
  if (!page) {
    return {
      title: 'Page not found | Dentistry by Divya',
      description: 'This page does not exist. Find dental treatments and contact details for Dentistry by Divya, Jaipur.',
      noindex: true,
    }
  }
  return { ...page, path, url: abs(path) }
}

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Tags for the <head> of a pre-rendered page. */
export function renderHead(pathname) {
  const seo = getSeo(pathname)
  const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
  ]
  if (!seo.noindex) {
    // The share card already shows the clinic name, so every page can use it.
    const card = abs('/og-image.jpg')

    const graph = { '@context': 'https://schema.org', '@graph': [clinicSchema, doctorSchema, websiteSchema, ...seo.schema] }
    tags.push(
      `<link rel="canonical" href="${seo.url}" />`,
      meta('property', 'og:type', 'website'),
      meta('property', 'og:site_name', CLINIC.name),
      meta('property', 'og:locale', 'en_IN'),
      meta('property', 'og:title', seo.title),
      meta('property', 'og:description', seo.description),
      meta('property', 'og:url', seo.url),
      meta('property', 'og:image', card),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
      meta('property', 'og:image:alt', 'Dentistry by Divya, dental clinic in C-Scheme, Jaipur'),
      meta('name', 'twitter:card', 'summary_large_image'),
      `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`,
    )
  }
  return tags.join('\n    ')
}

export function renderSitemap() {
  const urls = PATHS.map((path) => {
    const images = PAGES[path].images
      .map((i) => `    <image:image><image:loc>${imageUrl(i.name)}</image:loc></image:image>`)
      .join('\n')
    return `  <url>\n    <loc>${abs(path)}</loc>\n${images}\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
}

export const renderRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`
