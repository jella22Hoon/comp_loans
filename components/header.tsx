"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">{"%%"}</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            {"금리비교"}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#compare" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            {"금리비교"}
          </Link>
          <Link href="#calculator" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            {"대출계산기"}
          </Link>
          <Link href="#faq" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            {"자주 묻는 질문"}
          </Link>
        </nav>

        <div className="hidden md:flex">
          <Button className="rounded-full px-6">
            {"상담 신청"}
          </Button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <Link href="#compare" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              {"금리비교"}
            </Link>
            <Link href="#calculator" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              {"대출계산기"}
            </Link>
            <Link href="#faq" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              {"자주 묻는 질문"}
            </Link>
            <Button className="mt-2 w-full rounded-full">
              {"상담 신청"}
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
