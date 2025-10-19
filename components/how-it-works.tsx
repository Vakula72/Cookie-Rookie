"use client"

import { ArrowRight } from "lucide-react"

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Submit Claim",
      description: "Patient or provider submits claim through the platform with medical documentation.",
      icon: "📋",
    },
    {
      number: "02",
      title: "AI Validation",
      description: "Autonomous agents verify policy, medical codes, and eligibility instantly.",
      icon: "🤖",
    },
    {
      number: "03",
      title: "Fraud Detection",
      description: "Multi-agent analysis detects anomalies and patterns in real-time.",
      icon: "🛡️",
    },
    {
      number: "04",
      title: "Smart Settlement",
      description: "Blockchain executes payment within 60 seconds with full transparency.",
      icon: "⚡",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground">From submission to settlement in under a minute.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-4 shadow-lg">
                  {step.number}
                </div>
                <div className="text-4xl mb-3">{step.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-center">{step.title}</h3>
                <p className="text-muted-foreground text-center text-sm">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-8 -right-4 items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-accent/50" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
