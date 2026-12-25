import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container-x pt-24 pb-10">
      <h1 className="font-serif text-5xl md:text-7xl">We can’t find that page</h1>
      <p className="mt-6 text-muted-foreground">It may have moved. These links should help.</p>
      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link to="/" className="rounded-full bg-primary text-primary-foreground px-7 py-4">Go to home page</Link>
        <Link to="/services" className="rounded-full border border-primary px-7 py-4">See treatments</Link>
        <Link to="/contact-us" className="rounded-full border border-primary px-7 py-4">Contact the clinic</Link>
      </div>
    </section>
  )
}
