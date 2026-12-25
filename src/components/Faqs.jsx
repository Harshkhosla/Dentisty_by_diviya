export default function Faqs({ title, faqs }) {
  return (
    <section className="container-x py-20 grid md:grid-cols-[1fr_1.6fr] gap-10 items-start">
      <h2 className="font-serif text-4xl md:text-5xl leading-[1.05]">{title}</h2>
      <div className="divide-y divide-border border-y border-border">
        {faqs.map(({ q, a }) => (
          <div key={q} className="py-6">
            <h3 className="font-serif text-2xl">{q}</h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">{a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
