"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

const stats = [
  { label: "Happy Customers", value: 10000, suffix: "+" },
  { label: "Phone Models", value: 500, suffix: "+" },
  { label: "Years Experience", value: 15, suffix: "" },
  { label: "Service Centers", value: 3, suffix: "" },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Hyderabad&apos;s Trusted Mobile Store</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Find Your Perfect{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Smartphone
              </span>{" "}
              Today
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Explore the latest smartphones from Apple, Samsung, Vivo, OPPO and
              more. Best prices, genuine warranty, and unmatched service at Sree
              Sambhavi Mobiles.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-primary/25 transition-all text-base"
              >
                Explore Products
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 text-base"
              >
                View Offers
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 sm:gap-12 mt-12 pt-12 border-t border-border">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center min-w-[100px]">
                  <div className="text-2xl sm:text-3xl font-bold text-foreground whitespace-nowrap">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-muted-foreground mt-1 whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-[3rem] blur-3xl scale-110 animate-pulse" />

              {/* Phone Frame */}
              <div className="relative w-64 sm:w-72 md:w-80 aspect-[9/19] bg-gradient-to-b from-slate-800 to-slate-900 rounded-[2.5rem] p-2 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 via-white to-accent/20 rounded-[2rem] overflow-hidden relative">
                  {/* Screen Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg">
                      <span className="text-white text-2xl font-bold">SS</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      Latest Models
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      iPhone 16, Galaxy S25, and more
                    </p>
                  </div>

                  {/* Notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-6 bg-slate-900 rounded-full" />
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 px-3 py-2 bg-white rounded-xl shadow-lg animate-bounce">
                <span className="text-sm font-semibold text-primary">
                  EMI Available
                </span>
              </div>
              <div className="absolute -bottom-4 -left-4 px-3 py-2 bg-white rounded-xl shadow-lg animate-bounce delay-500">
                <span className="text-sm font-semibold text-accent">
                  Free Delivery
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
