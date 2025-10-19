"use client"

import { Star } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      quote: "This platform eliminated our claims backlog in weeks. Our patients are finally getting paid on time.",
      author: "Dr. Sarah Chen",
      role: "Hospital Administrator",
      rating: 5,
    },
    {
      quote: "The fraud detection caught $2M in suspicious claims we would have missed. Game-changing.",
      author: "James Rodriguez",
      role: "Insurance Director",
      rating: 5,
    },
    {
      quote: "I earned $5,000 by sharing my medical data. Finally, patients are valued.",
      author: "Maria Thompson",
      role: "Patient",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Trusted by Industry Leaders</h2>
          <p className="text-lg text-muted-foreground">See what healthcare professionals are saying.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="p-8 rounded-xl border border-border bg-card hover:border-accent/50 transition">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg mb-6 text-muted-foreground italic">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
