import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">{"%%"}</span>
              </div>
              <span className="text-lg font-bold text-foreground">{"금리비교"}</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {"대한민국 주요 은행의 대출 금리를 한눈에 비교하고 최적의 대출 상품을 찾아보세요."}
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">{"서비스"}</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="#compare-mortgage" className="text-xs text-muted-foreground hover:text-foreground">
                  {"주택담보대출 비교"}
                </Link>
              </li>
              <li>
                <Link href="#compare-personal" className="text-xs text-muted-foreground hover:text-foreground">
                  {"신용대출 비교"}
                </Link>
              </li>
              <li>
                <Link href="#compare-jeonse" className="text-xs text-muted-foreground hover:text-foreground">
                  {"전세대출 비교"}
                </Link>
              </li>
              <li>
                <Link href="#calculator" className="text-xs text-muted-foreground hover:text-foreground">
                  {"대출 계산기"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">{"고객지원"}</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="#faq" className="text-xs text-muted-foreground hover:text-foreground">
                  {"자주 묻는 질문"}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-xs text-muted-foreground hover:text-foreground">
                  {"이용약관"}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-xs text-muted-foreground hover:text-foreground">
                  {"개인정보처리방침"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">{"문의"}</h4>
            <ul className="flex flex-col gap-2">
              <li className="text-xs text-muted-foreground">
                {"고객센터: 1588-0000"}
              </li>
              <li className="text-xs text-muted-foreground">
                {"평일 09:00 ~ 18:00"}
              </li>
              <li className="text-xs text-muted-foreground">
                {"이메일: help@gumri.co.kr"}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-center text-xs text-muted-foreground">
            {"본 서비스는 금융상품 중개 서비스로, 대출 실행은 각 금융기관에서 이루어집니다. 금리 및 한도는 개인 신용도에 따라 달라질 수 있습니다."}
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {"\u00A9 2026 금리비교. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}
