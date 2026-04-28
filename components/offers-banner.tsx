"use client"

import { Percent, ArrowRight, CreditCard, RefreshCw, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"

const offers = [
  {
    icon: CreditCard,
    title: "0% EMI Available",
    description: "On all smartphones above ₹15,000. No cost EMI up to 12 months.",
    highlight: "No Processing Fee",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: RefreshCw,
    title: "Exchange & Save",
    description: "Get up to ₹25,000 off when you exchange your old smartphone.",
    highlight: "Instant Valuation",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Gift,
    title: "Combo Offers",
    description: "Buy any flagship phone and get accessories at 50% off.",
    highlight: "Limited Time",
    color: "from-orange-500 to-rose-500",
  },
]

export function OffersBanner() {
  return (
    <section id="offers" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-accent-foreground text-sm font-medium mb-4">
            <Percent className="w-4 h-4" />
            <span>Special Offers</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Exclusive <span className="text-primary">Deals</span> for You
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take advantage of our special offers and save big on your next
            smartphone purchase.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="relative group bg-white rounded-2xl border border-border p-6 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Background Gradient */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${offer.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`}
              />

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${offer.color} flex items-center justify-center mb-4 shadow-lg`}
              >
                <offer.icon className="w-7 h-7 text-white" />
              </div>

              {/* Highlight Badge */}
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
                {offer.highlight}
              </span>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-2">
                {offer.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {offer.description}
              </p>

              {/* CTA */}
              <Button
                variant="ghost"
                className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent group/btn"
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>

        {/* Big Banner */}
        <div className="mt-12 relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-primary/90 to-accent p-8 md:p-12">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Get Up to 30% Off on Flagship Phones!
              </h3>
              <p className="text-white/80 max-w-xl">
                Limited time offer on iPhone 16 series, Samsung Galaxy S25, and
                more premium smartphones.
              </p>
            </div>
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 shadow-lg shrink-0"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
