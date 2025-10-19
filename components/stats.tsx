"use client"

export default function Stats() {
  const stats = [
    { value: "60s", label: "Claim Settlement", subtext: "vs 45-180 days industry average" },
    { value: "90%", label: "Cost Reduction", subtext: "Administrative overhead eliminated" },
    { value: "$1T", label: "Annual Waste", subtext: "Eliminated globally by 2030" },
    { value: "100%", label: "Fraud Detection", subtext: "Real-time AI pattern analysis" },
  ]

  return (
    <section id="stats" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-lg hover:bg-primary/10 transition">
              <div className="text-4xl sm:text-5xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="font-semibold text-foreground mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.subtext}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
