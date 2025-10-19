"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$999",
      period: "/month",
      description: "Perfect for small clinics and practices",
      features: [
        "Up to 500 claims/month",
        "Basic fraud detection",
        "Email support",
        "Standard analytics",
        "HIPAA compliant",
      ],
      cta: "Start Free Trial",
      highlighted: false,
    },
    {
      name: "Professional",
      price: "$4,999",
      period: "/month",
      description: "For mid-size hospitals and insurers",
      features: [
        "Up to 50,000 claims/month",
        "Advanced AI fraud detection",
        "Priority support",
        "Real-time analytics",
        "Custom integrations",
        "Dedicated account manager",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large healthcare networks",
      features: [
        "Unlimited claims",
        "Custom AI models",
        "24/7 phone support",
        "Advanced analytics & reporting",
        "White-label options",
        "On-premise deployment",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground">Choose the plan that fits your organization.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-xl border p-8 transition-all ${
                plan.highlighted
                  ? "border-accent bg-accent/5 shadow-lg scale-105"
                  : "border-border bg-card hover:border-accent/50"
              }`}
            >
              {plan.highlighted && (
                <div className="inline-block mb-4 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground text-sm ml-2">{plan.period}</span>
              </div>
              <Button
                size="lg"
                className={`w-full mb-8 ${
                  plan.highlighted
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {plan.cta}
              </Button>
              <ul className="space-y-3">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
