"use client"

import { Truck, Shield, CreditCard, RefreshCw } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "On orders above ₹15,000",
  },
  {
    icon: Shield,
    title: "Genuine Warranty",
    description: "Official brand warranty",
  },
  {
    icon: CreditCard,
    title: "Easy EMI",
    description: "0% interest available",
  },
  {
    icon: RefreshCw,
    title: "Exchange Offer",
    description: "Best value for old phone",
  },
]

export function FeaturesStrip() {
  return (
    <section className="py-8 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-center gap-4 group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center shrink-0 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm sm:text-base">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
