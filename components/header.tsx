"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/placeholder-logo.svg" alt="숭실대학교 로고" width={32} height={32} />
            <div className="flex items-baseline gap-2">
              <div className="text-xl font-bold text-primary">숭실대학교</div>
              <div className="hidden md:block text-sm text-muted-foreground">벤처경영학과</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              학과소개
            </a>
            <a href="#curriculum" className="text-sm font-medium hover:text-primary transition-colors">
              교육과정
            </a>
            <a href="#faculty" className="text-sm font-medium hover:text-primary transition-colors">
              교수진
            </a>
            <a href="#news" className="text-sm font-medium hover:text-primary transition-colors">
              소식
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              문의
            </a>
          </nav>

          <Button className="hidden md:flex" size="sm">
            입학안내
          </Button>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
                학과소개
              </a>
              <a href="#curriculum" className="text-sm font-medium hover:text-primary transition-colors">
                교육과정
              </a>
              <a href="#faculty" className="text-sm font-medium hover:text-primary transition-colors">
                교수진
              </a>
              <a href="#news" className="text-sm font-medium hover:text-primary transition-colors">
                소식
              </a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
                문의
              </a>
              <Button className="w-full" size="sm">
                입학안내
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
