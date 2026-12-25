/** Responsive photo from public/images. Sources are 900x1200, with a 480px-wide version. */
export default function Photo({ name, alt, sizes = '(min-width: 768px) 50vw, 100vw', priority = false, className }) {
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-480.webp 480w, /images/${name}.webp 900w`}
      sizes={sizes}
      width="900"
      height="1200"
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  )
}
