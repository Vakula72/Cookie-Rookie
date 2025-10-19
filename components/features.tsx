"use client"

import { Zap, Shield, TrendingUp, Users, Lock, Coins, ZapIcon, Brain } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: "Lightning-Fast Settlement",
      description: "Autonomous AI agents validate claims in 60 seconds with blockchain-backed verification.",
      highlight: true,
    },
    {
      icon: Shield,
      title: "Fraud Prevention",
      description: "Multi-agent pattern analysis detects anomalies in real-time with 100% accuracy.",
    },
    {
      icon: TrendingUp,
      title: "Cross-Border Payments",
      description: "Instant international settlements using tokenized smart contracts.",
    },
    {
      icon: Users,
      title: "Patient Empowerment",
      description: "Own and monetize your medical data. Earn $500-$50K per individual.",
      highlight: true,
    },
    {
      icon: Lock,
      title: "Transparent Audit Trail",
      description: "Immutable blockchain records ensure complete transparency and compliance.",
    },
    {
      icon: Coins,
      title: "Cost Elimination",
      description: "90% reduction in administrative overhead through full automation.",
    },
    {
      icon: Brain,
      title: "Intelligent Routing",
      description: "AI learns from every claim to optimize future processing and reduce errors.",
    },
    {
      icon: ZapIcon,
      title: "Real-Time Analytics",
      description: "Live dashboards with predictive insights for providers and insurers.",
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powered by AI & Blockchain</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Eight revolutionary capabilities that transform healthcare insurance forever.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={i}
                className={`p-6 rounded-xl border transition-all duration-300 ${
                  feature.highlight
                    ? "bg-accent/5 border-accent/50 hover:bg-accent/10"
                    : "bg-card border-border hover:bg-primary/5 hover:border-accent/50"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition ${
                    feature.highlight ? "bg-accent/20" : "bg-accent/10 group-hover:bg-accent/20"
                  }`}
                >
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
