import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 bg-[url('/students-working-together-startup.jpg')] bg-cover bg-center opacity-20" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-primary-foreground/10 rounded-full text-sm font-medium">
            혁신과 창업의 중심
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            미래를 창조하는
            <br />
            벤처경영학과
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
            창업가 정신과 실무 역량을 갖춘 글로벌 비즈니스 리더를 양성합니다
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-base">
              학과 둘러보기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              입학 상담하기
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
