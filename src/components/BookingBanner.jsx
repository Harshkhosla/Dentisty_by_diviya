import { Link } from 'react-router-dom'
import { CLINIC } from '../data.js'

export default function BookingBanner({ title, text }) {
  return (
    <section className="container-x">
      <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-16 flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl md:text-4xl">{title}</h2>
          <p className="mt-3 text-sm opacity-80 leading-relaxed">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact-us" className="rounded-full bg-primary-foreground text-primary px-7 py-4 text-sm">
            Book Appointment →
          </Link>
          <a href={CLINIC.phoneHref} className="rounded-full border border-primary-foreground/40 px-7 py-4 text-sm">
            Call {CLINIC.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
