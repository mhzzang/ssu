import { Card } from "@/components/ui/card"
import { Calendar } from "lucide-react"

const news = [
  {
    date: "2025.10.15",
    category: "수상",
    title: "2025 대학생 창업경진대회 대상 수상",
    description: "본과 학생팀이 혁신적인 비즈니스 모델로 대상을 수상했습니다.",
  },
  {
    date: "2025.09.20",
    category: "행사",
    title: "글로벌 스타트업 포럼 개최",
    description: "해외 유명 창업가들을 초청한 특별 강연이 진행되었습니다.",
  },
  {
    date: "2025.08.30",
    category: "취업",
    title: "졸업생 취업률 95% 달성",
    description: "2025년 졸업생들의 우수한 취업 성과를 기록했습니다.",
  },
  {
    date: "2025.07.10",
    category: "창업",
    title: "재학생 창업 기업 투자 유치",
    description: "학과 재학생이 운영하는 스타트업이 시리즈A 투자를 유치했습니다.",
  },
]

export function NewsSection() {
  return (
    <section id="news" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">학과 소식</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            벤처경영학과의 최신 소식과 성과를 확인하세요
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {news.map((item, index) => (
            <Card key={index} className="p-6 bg-card hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium text-muted-foreground">{item.date}</span>
                    <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
