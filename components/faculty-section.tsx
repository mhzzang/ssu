import { Card } from "@/components/ui/card"
import { Mail, Phone } from "lucide-react"
import Image from "next/image"

const faculty = [
  {
    name: "김창업",
    title: "교수 / 학과장",
    specialty: "벤처경영, 창업전략",
    email: "startup@ssu.ac.kr",
    phone: "02-820-0000",
    image: "/placeholder-user.jpg",
  },
  {
    name: "이혁신",
    title: "교수",
    specialty: "기업가정신, 비즈니스모델",
    email: "innovation@ssu.ac.kr",
    phone: "02-820-0001",
    image: "/placeholder-user.jpg",
  },
  {
    name: "박경영",
    title: "부교수",
    specialty: "중소기업론, 경영전략",
    email: "management@ssu.ac.kr",
    phone: "02-820-0002",
    image: "/placeholder-user.jpg",
  },
  {
    name: "정성장",
    title: "조교수",
    specialty: "스타트업 마케팅, 디지털 비즈니스",
    email: "growth@ssu.ac.kr",
    phone: "02-820-0003",
    image: "/placeholder-user.jpg",
  },
]

export function FacultySection() {
  return (
    <section id="faculty" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">교수진</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            풍부한 실무 경험과 학문적 전문성을 갖춘 교수진이 여러분을 지도합니다
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {faculty.map((professor, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                <Image
                  src={professor.image}
                  alt={`${professor.name} 교수`}
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold mb-1">{professor.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{professor.title}</p>
                <p className="text-sm text-primary">{professor.specialty}</p>
              </div>
              <div className="space-y-2 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${professor.email}`} className="text-xs hover:text-primary">
                    {professor.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span className="text-xs">{professor.phone}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
