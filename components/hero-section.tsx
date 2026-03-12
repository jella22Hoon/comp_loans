"use client"

import { ArrowRight, TrendingDown, Shield, Zap } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5">
            <span className="flex h-2 w-2 rounded-full bg-accent" />
            <span className="text-xs font-medium text-muted-foreground">
              {"2026년 2월 기준 최신 금리 반영"}
            </span>
          </div>

          <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {"대출 금리,"}
            <br />
            {"한눈에 비교하세요"}
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {"주요 은행의 주택담보대출, 신용대출, 전세대출 금리를 실시간으로 비교하고 나에게 맞는 최저금리 상품을 찾아보세요."}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Button size="lg" className="rounded-full px-8 text-base">
              {"금리 비교 시작"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <a
              href="#calculator"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8 text-base")}
              onClick={(e) => {
                e.preventDefault()
                const el = document.querySelector("#calculator") ?? document.querySelector("[data-calculator]")
                if (el) {
                  const y = el.getBoundingClientRect().top + window.scrollY
                  window.scrollTo({ top: y, behavior: "smooth" })
                } else {
                  window.location.hash = "calculator"
                }
              }}
            >
              {"대출 계산기"}
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <TrendingDown className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{"최저금리 탐색"}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {"20개 이상 은행의 금리를 비교하여 가장 낮은 금리를 찾아드립니다"}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <Shield className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{"신뢰할 수 있는 정보"}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {"금융감독원 공시 데이터를 기반으로 정확한 금리 정보를 제공합니다"}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <Zap className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{"간편한 비교"}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {"복잡한 대출 상품을 쉽고 빠르게 비교할 수 있습니다"}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
