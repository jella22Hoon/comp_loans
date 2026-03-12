"use client"

import { useState, useMemo } from "react"
import { Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function formatKRW(value: number): string {
  if (value >= 10000) {
    const eok = Math.floor(value / 10000)
    const man = value % 10000
    if (man === 0) return `${eok}억원`
    return `${eok}억 ${man.toLocaleString()}만원`
  }
  return `${value.toLocaleString()}만원`
}

export function LoanCalculator() {
  const [amount, setAmount] = useState(30000) // in 만원
  const [rate, setRate] = useState(3.5)
  const [period, setPeriod] = useState(30) // years
  const [repayType, setRepayType] = useState("equal") // equal principal+interest

  const result = useMemo(() => {
    const principal = amount * 10000 // 원
    const monthlyRate = rate / 100 / 12
    const months = period * 12

    if (repayType === "equal") {
      // 원리금균등
      if (monthlyRate === 0) {
        const monthlyPayment = principal / months
        return {
          monthlyPayment: Math.round(monthlyPayment),
          totalPayment: Math.round(principal),
          totalInterest: 0,
        }
      }
      const monthlyPayment =
        principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      const totalPayment = monthlyPayment * months
      return {
        monthlyPayment: Math.round(monthlyPayment),
        totalPayment: Math.round(totalPayment),
        totalInterest: Math.round(totalPayment - principal),
      }
    } else {
      // 원금균등
      const monthlyPrincipal = principal / months
      const firstMonthInterest = principal * monthlyRate
      const firstMonthPayment = monthlyPrincipal + firstMonthInterest
      let totalInterest = 0
      for (let i = 0; i < months; i++) {
        totalInterest += (principal - monthlyPrincipal * i) * monthlyRate
      }
      return {
        monthlyPayment: Math.round(firstMonthPayment),
        totalPayment: Math.round(principal + totalInterest),
        totalInterest: Math.round(totalInterest),
      }
    }
  }, [amount, rate, period, repayType])

  return (
    <section id="calculator" data-calculator className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {"대출 계산기"}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            {"대출 금액, 금리, 기간을 입력하여 월 상환액을 계산해 보세요"}
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {/* Input Section */}
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 lg:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                <Calculator className="h-5 w-5 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{"대출 조건 입력"}</h3>
            </div>

            <div className="flex flex-col gap-2">
              <Label id="amount-label" className="text-sm font-medium text-foreground">
                {"대출 금액"}
              </Label>
              <div className="text-right text-sm font-semibold text-accent">
                {formatKRW(amount)}
              </div>
              <Slider
                aria-labelledby="amount-label"
                min={1000}
                max={100000}
                step={500}
                value={[amount]}
                onValueChange={(value) => setAmount(value[0])}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{"1,000만원"}</span>
                <span>{"10억원"}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="rate-input" className="text-sm font-medium text-foreground">
                {"대출 금리 (%)"}
              </Label>
              <Input
                id="rate-input"
                type="number"
                step="0.01"
                min="0.1"
                max="20"
                value={rate}
                onChange={(e) => setRate(parseFloat(e.target.value) || 0)}
                className="text-right"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label id="period-label" className="text-sm font-medium text-foreground">
                {"대출 기간"}
              </Label>
              <div className="text-right text-sm font-semibold text-accent">
                {period}{"년"}
              </div>
              <Slider
                aria-labelledby="period-label"
                min={1}
                max={40}
                step={1}
                value={[period]}
                onValueChange={(value) => setPeriod(value[0])}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{"1년"}</span>
                <span>{"40년"}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="repay-type" className="text-sm font-medium text-foreground">
                {"상환 방식"}
              </Label>
              <Select value={repayType} onValueChange={setRepayType}>
                <SelectTrigger id="repay-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equal">{"원리금균등상환"}</SelectItem>
                  <SelectItem value="principal">{"원금균등상환"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Result Section */}
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 lg:p-8">
            <h3 className="text-lg font-semibold text-foreground">{"계산 결과"}</h3>

            <div className="flex flex-1 flex-col justify-center gap-6">
              <div className="rounded-2xl bg-primary p-6 text-center">
                <p className="text-sm text-primary-foreground/70">{"월 상환액"}</p>
                <p className="mt-1 text-3xl font-bold text-primary-foreground">
                  {Math.round(result.monthlyPayment / 10000) >= 1
                    ? `${(result.monthlyPayment / 10000).toFixed(1)}만원`
                    : `${result.monthlyPayment.toLocaleString()}원`}
                </p>
                {repayType === "principal" && (
                  <p className="mt-1 text-xs text-primary-foreground/50">
                    {"* 첫 달 기준 (매월 감소)"}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-secondary p-4 text-center">
                  <p className="text-xs text-muted-foreground">{"총 상환 금액"}</p>
                  <p className="mt-1 text-lg font-bold text-foreground">
                    {formatKRW(Math.round(result.totalPayment / 10000))}
                  </p>
                </div>
                <div className="rounded-xl bg-secondary p-4 text-center">
                  <p className="text-xs text-muted-foreground">{"총 이자"}</p>
                  <p className="mt-1 text-lg font-bold text-foreground">
                    {formatKRW(Math.round(result.totalInterest / 10000))}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{"대출 원금"}</span>
                  <span className="font-medium text-foreground">{formatKRW(amount)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{"적용 금리"}</span>
                  <span className="font-medium text-foreground">{rate}%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{"대출 기간"}</span>
                  <span className="font-medium text-foreground">{period}{"년 ("}{period * 12}{"개월)"}</span>
                </div>
              </div>
            </div>

            <Button className="w-full rounded-full" size="lg">
              {"맞춤 대출 상담 받기"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
