import { Link } from 'react-router-dom'
import { getService } from '../services.js'
import Photo from './Photo.jsx'

export default function ServiceCard({ slug, title, text, withLink = false }) {
  const { image, alt } = getService(slug)
  const to = `/services/${slug}`
  return (
    <article className="group rounded-3xl bg-cream border border-border/50 p-6 hover:shadow-lg transition-shadow">
      <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
        <Photo
          name={image}
          alt={alt}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 90vw"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <h3 className="font-serif text-2xl mt-6">
        <Link to={to}>{title}</Link>
      </h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p>
      {withLink && (
        <Link
          to={to}
          aria-label={`Learn more about ${title}`}
          className="mt-5 inline-flex items-center gap-1 text-sm underline underline-offset-4 decoration-gold"
        >
          Learn More →
        </Link>
      )}
    </article>
  )
}
