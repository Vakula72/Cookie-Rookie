"use client"

import { Shield, Lock, Eye, Zap } from "lucide-react"

export default function Security() {
  const features = [
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Full compliance with healthcare privacy regulations and data protection standards.",
    },
    {
      icon: Lock,
      title: "End-to-End Encryption",
      description: "Military-grade encryption for all data in transit and at rest.",
    },
    {
      icon: Eye,
      title: "Transparent Auditing",
      description: "Immutable blockchain records for complete transparency and compliance verification.",
    },
    {
      icon: Zap,
      title: "Real-Time Monitoring",
      description: "24/7 security monitoring and threat detection with instant alerts.",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Enterprise-Grade Security</h2>
          <p className="text-lg text-muted-foreground">Your data is protected with the highest security standards.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div key={i} className="p-6 rounded-xl border border-border bg-card hover:border-accent/50 transition">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
