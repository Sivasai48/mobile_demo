import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { FeaturesStrip } from "@/components/features-strip"
import { ProductsGrid } from "@/components/products-grid"
import { Accessories } from "@/components/accessories"
import { OffersBanner } from "@/components/offers-banner"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturesStrip />
      <ProductsGrid />
      <Accessories />
      <OffersBanner />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
