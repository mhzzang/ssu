export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 class="text-xl font-bold mb-4">숭실대학교 벤처경영학과</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              혁신과 창업을 선도하는 미래형 인재 양성
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">바로가기</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  학과소개
                </a>
              </li>
              <li>
                <a
                  href="#curriculum"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  교육과정
                </a>
              </li>
              <li>
                <a
                  href="#faculty"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  교수진
                </a>
              </li>
              <li>
                <a href="#news" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  학과소식
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">관련 사이트</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.ssu.ac.kr"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  숭실대학교
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  입학처
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  창업지원단
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  산학협력단
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>© 2025 숭실대학교 벤처경영학과. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
