import { Card } from "@/components/ui/card"
import { BookOpen, Briefcase, Rocket, GraduationCap } from "lucide-react"

const curriculumAreas = [
  {
    icon: BookOpen,
    year: "1-2학년",
    title: "기초 과정",
    courses: ["경영학 원론", "회계학 기초", "마케팅 원론", "경제학 개론"],
  },
  {
    icon: Briefcase,
    year: "2-3학년",
    title: "전공 심화",
    courses: ["벤처경영론", "중소기업론", "창업실무", "비즈니스 모델 설계"],
  },
  {
    icon: Rocket,
    year: "3-4학년",
    title: "창업 실습",
    courses: ["창업 프로젝트", "벤처캐피탈", "기업가정신", "스타트업 인턴십"],
  },
  {
    icon: GraduationCap,
    year: "4학년",
    title: "졸업 프로젝트",
    courses: ["캡스톤 디자인", "창업 경진대회", "산학협력 프로젝트", "졸업논문"],
  },
]

export function CurriculumSection() {
  return (
    <section id="curriculum" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">교육과정</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            체계적인 단계별 교육과정을 통해 창업과 경영의 전문가로 성장합니다
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {curriculumAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <Card key={index} className="p-6 bg-card hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <div className="text-sm font-medium text-accent mb-2">{area.year}</div>
                <h3 className="text-xl font-bold mb-4">{area.title}</h3>
                <ul className="space-y-2">
                  {area.courses.map((course, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start">
                      <span className="mr-2">•</span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
