import { Card } from "@/components/ui/card"
import { Lightbulb, Users, TrendingUp, Award } from "lucide-react"

const features = [
  {
    icon: Lightbulb,
    title: "혁신적 교육",
    description: "실전 중심의 창업 교육과 최신 비즈니스 트렌드를 반영한 커리큘럼",
  },
  {
    icon: Users,
    title: "산학협력",
    description: "기업과의 긴밀한 협력을 통한 실무 경험과 네트워킹 기회 제공",
  },
  {
    icon: TrendingUp,
    title: "창업 지원",
    description: "체계적인 창업 지원 프로그램과 멘토링으로 성공적인 창업 도모",
  },
  {
    icon: Award,
    title: "우수한 성과",
    description: "다수의 성공적인 창업 사례와 취업률로 입증된 교육 품질",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">학과 소개</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            벤처경영학과는 창업가 정신과 경영 실무 능력을 겸비한 미래형 인재를 양성하는 학과입니다
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">비전과 목표</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              우리 학과는 급변하는 비즈니스 환경에서 혁신을 주도하고 새로운 가치를 창출할 수 있는 인재를 양성합니다.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              이론과 실무를 겸비한 교육 프로그램을 통해 학생들이 창업가로서, 경영자로서 성공할 수 있도록 지원합니다.
            </p>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden">
            <img src="/students-working-together-startup.jpg" alt="학생들의 협업" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
