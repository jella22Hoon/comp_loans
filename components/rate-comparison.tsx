"use client"

import { useState, useEffect } from "react"
import { ArrowUpDown, Star } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type LoanProduct = {
  id: number
  bank: string
  product: string
  minRate: number
  maxRate: number
  type: string
  best?: boolean
}

const mortgageLoans: LoanProduct[] = [
  { id: 1, bank: "KB국민은행", product: "KB주택담보대출", minRate: 3.45, maxRate: 4.21, type: "주택담보", best: true },
  { id: 2, bank: "신한은행", product: "신한 주택대출", minRate: 3.52, maxRate: 4.35, type: "주택담보" },
  { id: 3, bank: "하나은행", product: "하나 원큐 주택대출", minRate: 3.48, maxRate: 4.28, type: "주택담보" },
  { id: 4, bank: "우리은행", product: "우리 아낌e 주택대출", minRate: 3.55, maxRate: 4.40, type: "주택담보" },
  { id: 5, bank: "NH농협은행", product: "NH주택대출", minRate: 3.50, maxRate: 4.32, type: "주택담보" },
  { id: 6, bank: "IBK기업은행", product: "IBK주택담보대출", minRate: 3.60, maxRate: 4.45, type: "주택담보" },
]

const personalLoans: LoanProduct[] = [
  { id: 7, bank: "카카오뱅크", product: "카카오뱅크 신용대출", minRate: 3.89, maxRate: 11.49, type: "신용대출", best: true },
  { id: 8, bank: "토스뱅크", product: "토스뱅크 신용대출", minRate: 3.92, maxRate: 10.99, type: "신용대출" },
  { id: 9, bank: "KB국민은행", product: "KB직장인 신용대출", minRate: 4.15, maxRate: 12.50, type: "신용대출" },
  { id: 10, bank: "신한은행", product: "신한 쏠편한 신용대출", minRate: 4.05, maxRate: 11.80, type: "신용대출" },
  { id: 11, bank: "하나은행", product: "하나 원큐 신용대출", minRate: 4.20, maxRate: 12.00, type: "신용대출" },
  { id: 12, bank: "우리은행", product: "우리 직장인대출", minRate: 4.10, maxRate: 11.90, type: "신용대출" },
]

const jeonseLoans: LoanProduct[] = [
  { id: 13, bank: "KB국민은행", product: "KB전세대출", minRate: 3.30, maxRate: 4.10, type: "전세대출", best: true },
  { id: 14, bank: "신한은행", product: "신한 전세대출", minRate: 3.35, maxRate: 4.15, type: "전세대출" },
  { id: 15, bank: "하나은행", product: "하나 전세대출", minRate: 3.40, maxRate: 4.20, type: "전세대출" },
  { id: 16, bank: "우리은행", product: "우리 전세대출", minRate: 3.38, maxRate: 4.18, type: "전세대출" },
  { id: 17, bank: "NH농협은행", product: "NH전세대출", minRate: 3.42, maxRate: 4.25, type: "전세대출" },
  { id: 18, bank: "IBK기업은행", product: "IBK전세대출", minRate: 3.50, maxRate: 4.30, type: "전세대출" },
]

type SortKey = "minRate" | "maxRate" | "bank"

function sortLoans(loans: LoanProduct[], sortKey: SortKey, asc: boolean) {
  return [...loans].sort((a, b) => {
    if (sortKey === "bank") {
      return asc ? a.bank.localeCompare(b.bank) : b.bank.localeCompare(a.bank)
    }
    return asc ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey]
  })
}

function LoanTable({ loans }: { loans: LoanProduct[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("minRate")
  const [asc, setAsc] = useState(true)

  const sorted = sortLoans(loans, sortKey, asc)

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setAsc(!asc)
    } else {
      setSortKey(key)
      setAsc(true)
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      {/* Desktop Table */}
      <div className="hidden md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {"은행"}
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {"상품명"}
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort("minRate")}
                  className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
                >
                  {"최저금리"}
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort("maxRate")}
                  className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
                >
                  {"최고금리"}
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {""}
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((loan, idx) => (
              <tr key={loan.id} className={`border-b border-border transition-colors last:border-0 hover:bg-secondary/30 ${idx === 0 ? "bg-accent/5" : ""}`}>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-foreground">
                      {loan.bank.slice(0, 2)}
                    </div>
                    <span className="text-sm font-medium text-foreground">{loan.bank}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-sm text-muted-foreground">{loan.product}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">{loan.minRate}%</span>
                    {loan.best && (
                      <Badge variant="secondary" className="bg-accent/10 text-accent">
                        <Star className="mr-1 h-3 w-3" />
                        {"최저"}
                      </Badge>
                    )}
                  </div>
                </td>
                <td className="px-6 py-5 text-sm text-muted-foreground">{loan.maxRate}%</td>
                <td className="px-6 py-5 text-right">
                  <Button variant="outline" size="sm" className="rounded-full text-xs">
                    {"상세보기"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="flex flex-col gap-0 divide-y divide-border md:hidden">
        {sorted.map((loan) => (
          <div key={loan.id} className="flex flex-col gap-3 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-foreground">
                  {loan.bank.slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{loan.bank}</p>
                  <p className="text-xs text-muted-foreground">{loan.product}</p>
                </div>
              </div>
              {loan.best && (
                <Badge variant="secondary" className="bg-accent/10 text-accent">
                  <Star className="mr-1 h-3 w-3" />
                  {"최저"}
                </Badge>
              )}
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-4">
                <div>
                  <span className="text-xs text-muted-foreground">{"최저 "}</span>
                  <span className="text-lg font-bold text-foreground">{loan.minRate}%</span>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">{"최고 "}</span>
                  <span className="text-sm text-muted-foreground">{loan.maxRate}%</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-full text-xs">
                {"상세보기"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const TAB_TO_HASH: Record<string, string> = {
  mortgage: "compare-mortgage",
  personal: "compare-personal",
  jeonse: "compare-jeonse",
}

const HASH_TO_TAB: Record<string, string> = {
  "compare-mortgage": "mortgage",
  "compare-personal": "personal",
  "compare-jeonse": "jeonse",
}

function getTabFromHash(): string {
  if (typeof window === "undefined") return "mortgage"
  const hash = window.location.hash.slice(1)
  return HASH_TO_TAB[hash] ?? "mortgage"
}

export function RateComparison() {
  const [activeTab, setActiveTab] = useState(() => getTabFromHash())

  useEffect(() => {
    setActiveTab(getTabFromHash())
    const onHashChange = () => setActiveTab(getTabFromHash())
    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  return (
    <section id="compare" className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {"대출 금리 비교"}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            {"주요 은행의 대출 상품 금리를 한눈에 비교해 보세요"}
          </p>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(v) => {
            setActiveTab(v)
            if (typeof window !== "undefined") window.location.hash = TAB_TO_HASH[v] ?? "compare-mortgage"
          }}
          className="w-full"
        >
          <TabsList className="mx-auto mb-8 grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="mortgage">{"주택담보대출"}</TabsTrigger>
            <TabsTrigger value="personal">{"신용대출"}</TabsTrigger>
            <TabsTrigger value="jeonse">{"전세대출"}</TabsTrigger>
          </TabsList>

          <TabsContent value="mortgage">
            <LoanTable loans={mortgageLoans} />
          </TabsContent>
          <TabsContent value="personal">
            <LoanTable loans={personalLoans} />
          </TabsContent>
          <TabsContent value="jeonse">
            <LoanTable loans={jeonseLoans} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
