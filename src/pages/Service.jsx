import { Link, useParams } from 'react-router-dom'
import BookingBanner from '../components/BookingBanner.jsx'
import Faqs from '../components/Faqs.jsx'
import Photo from '../components/Photo.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { CLINIC } from '../data.js'
import { getService } from '../services.js'
import NotFound from './NotFound.jsx'

export default function Service() {
  const service = getService(useParams().slug)
  if (!service) return <NotFound />

  return (
    <div>
      <section className="container-x pt-10 pb-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-2">
            <li><Link to="/" className="hover:text-foreground">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">{service.title}</li>
          </ol>
        </nav>
        <div className="mt-10 grid md:grid-cols-[1.4fr_1fr] gap-12 items-start">
          <div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.02]">{service.title} in Jaipur</h1>
            {service.intro.map((p) => (
              <p key={p} className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">{p}</p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact-us" className="rounded-full bg-primary text-primary-foreground px-7 py-4 text-sm">
                Book a consultation →
              </Link>
              <a href={CLINIC.phoneHref} className="rounded-full border border-primary px-7 py-4 text-sm">
                Call {CLINIC.phone}
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Treatment by <Link to="/about-us" className="underline underline-offset-4">{CLINIC.doctor}, {CLINIC.qualification}</Link>{' '}
              at our clinic in C-Scheme, Jaipur.
            </p>
          </div>
          <Photo
            name={service.image}
            alt={service.alt}
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="rounded-3xl aspect-[4/5] object-cover w-full"
          />
        </div>
      </section>

      <section className="container-x pb-20 grid md:grid-cols-2 gap-6 items-start">
        <div className="rounded-3xl bg-cream border border-border/50 p-8 md:p-10">
          <h2 className="font-serif text-3xl md:text-4xl">{service.signsTitle}</h2>
          <ul className="mt-6 space-y-4">
            {service.signs.map((s) => (
              <li key={s} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-2 md:p-10">
          <h2 className="font-serif text-3xl md:text-4xl">What to expect, step by step</h2>
          <ol className="mt-6 space-y-6">
            {service.steps.map(([title, text], i) => (
              <li key={title} className="flex gap-5">
                <span className="h-10 w-10 rounded-full bg-gold/25 border border-gold/40 grid place-items-center shrink-0 font-serif">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl">{title}</h3>
                  <p className="mt-1 text-muted-foreground leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BookingBanner
        title="Not sure whether you need this?"
        text="Tell us what is bothering you and we will arrange an examination. This page is general information and does not replace advice from a dentist who has seen your teeth."
      />

      <Faqs title={`${service.title}: common questions`} faqs={service.faqs.map(([q, a]) => ({ q, a }))} />

      <section className="container-x">
        <h2 className="font-serif text-3xl md:text-4xl">Related treatments</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {service.related.map((slug) => (
            <ServiceCard key={slug} slug={slug} title={getService(slug).title} text={getService(slug).short} />
          ))}
        </div>
      </section>
    </div>
  )
}
