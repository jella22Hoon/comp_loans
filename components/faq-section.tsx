import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "대출 금리는 어떻게 결정되나요?",
    a: "대출 금리는 한국은행 기준금리, COFIX(자금조달비용지수), 은행별 가산금리 등에 의해 결정됩니다. 개인의 신용등급, 소득, 담보 유무에 따라 차등 적용됩니다.",
  },
  {
    q: "고정금리와 변동금리 중 어느 것이 유리한가요?",
    a: "금리 인하가 예상되는 시기에는 변동금리가 유리하고, 금리 인상이 예상되면 고정금리가 안정적입니다. 대출 기간과 개인 상황에 따라 선택하는 것이 좋습니다.",
  },
  {
    q: "주택담보대출 LTV, DTI란 무엇인가요?",
    a: "LTV(담보인정비율)는 담보 가치 대비 대출 가능 비율이며, DTI(총부채상환비율)는 연소득 대비 연간 원리금 상환액 비율입니다. 규제지역에 따라 한도가 달라집니다.",
  },
  {
    q: "신용등급이 낮아도 대출이 가능한가요?",
    a: "신용등급이 낮더라도 대출이 가능할 수 있으나, 금리가 높아질 수 있습니다. 정부 지원 서민금융상품이나 보증기관을 통한 대출을 활용하면 보다 유리한 조건을 받을 수 있습니다.",
  },
  {
    q: "중도상환수수료가 있나요?",
    a: "대부분의 은행에서 대출 후 3년 이내 상환 시 중도상환수수료(보통 1.2~1.5%)가 부과됩니다. 3년 이후에는 수수료가 면제되는 경우가 많습니다.",
  },
  {
    q: "대출 비교 서비스 이용 시 비용이 있나요?",
    a: "본 서비스의 대출 금리 비교 기능은 완전 무료입니다. 대출 신청 시 발생하는 비용은 각 은행의 기준에 따릅니다.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {"자주 묻는 질문"}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            {"대출과 금리에 관해 궁금한 점을 확인해 보세요"}
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="border-border">
              <AccordionTrigger className="text-left text-sm font-medium text-foreground hover:no-underline md:text-base">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
