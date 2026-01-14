"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import LanguageSwitcher from "@/components/language/LanguageSwitcher"
import { Menu, X } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import FadeIn from "./fade-in"

type Props = {
  dict: Record<string, any>
}

export function Header({ dict }: Props) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  const navItems = [
    { name: dict.nav_about, href: "#about" },
    { name: dict.nav_vision, href: "#vision" },
    { name: dict.nav_products, href: "#products" },
    { name: dict.nav_services, href: "#services" },
    { name: dict.nav_global, href: "#global-development" },
    { name: dict.nav_partner, href: "#partners" },
    { name: dict.nav_portfolio, href: "#portfolio" },
    { name: dict.nav_contact, href: "#contact" },
  ]

  // After mounting, we can safely show the UI that depends on the theme
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  // 모바일 메뉴 클릭 시 메뉴 닫기
  const handleMobileNavClick = () => {
    setMobileMenuOpen(false)
  }

  // Determine header background and text colors based on theme and scroll state
  const isLightTheme = mounted && theme === "light"

  return (
      <header
          className={cn(
              "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
              isScrolled
                  ? "bg-background/80 backdrop-blur-md shadow-sm py-3"
                  : isLightTheme
                      ? "bg-white py-5"
                      : "bg-transparent py-5",
          )}
      >
        <FadeIn>
          <div className="container mx-auto px-4 flex items-center justify-between">
            <Link href="/" className="relative z-10">
              {isLightTheme ? (
                  <Image
                      src="/images/logo-dark.png"
                      alt="Integro"
                      width={200}
                      height={70}
                      className="h-14 w-auto"
                  />
              ) : (
                  // 기본 이미지 (SSR 중에 표시됨)
                  <Image
                      src="/images/logo.png"
                      alt="Integro"
                      width={200}
                      height={70}
                      className="h-14 w-auto"
                  />
              )}
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <ul className="flex space-x-8">
                {navItems.map((item) => (
                    <li key={item.name}>
                      <Link
                          href={item.href}
                          className={cn(
                              "transition-colors font-medium",
                              isScrolled || !isLightTheme
                                  ? "text-foreground/80 hover:text-foreground"
                                  : "text-gray-800 hover:text-gray-900",
                          )}
                      >
                        {item.name}
                      </Link>
                    </li>
                ))}
              </ul>
              <LanguageSwitcher />
              <ThemeToggle />
              <Button onClick={scrollToAbout}>{dict.explore_services}</Button>
            </nav>

            {/* Mobile Navigation Toggle */}
            <div className="flex items-center space-x-4 md:hidden">
              <LanguageSwitcher />
              <ThemeToggle />
              <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* 모바일 네비게이션 메뉴 */}
        {mobileMenuOpen && (
            <FadeIn>
              <div className="md:hidden bg-background border-t border-border">
                <div className="container px-8 py-4">
                  <nav className="flex flex-col space-y-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-foreground hover:text-primary py-2 text-lg"
                            onClick={handleMobileNavClick}
                        >
                          {item.name}
                        </Link>
                    ))}
                    <Button onClick={() => {
                      scrollToAbout();
                      handleMobileNavClick();
                    }} className="w-full mt-2">
                      {dict.explore_services}
                    </Button>
                  </nav>
                </div>
              </div>
            </FadeIn>
        )}
      </header>
  )
}
