import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { RateComparison } from "@/components/rate-comparison"
import { LoanCalculator } from "@/components/loan-calculator"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <RateComparison />
        <LoanCalculator />
        <FaqSection />
      </main>
      <Footer />
    </div>
  )
}
