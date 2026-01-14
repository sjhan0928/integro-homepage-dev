"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronDown, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import FadeIn from "./fade-in"

type Props = {
  dict: Record<string, any>
}

export function HeroSection({ dict }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      subtitle: "INTEGRATION FOR GROWS",
      image: "/images/hero-1.jpg",
    },
    {
      id: 2,
      subtitle: "INTEGRATION FOR GROWS",
      image: "/images/hero-2.jpg",
    },
    {
      id: 3,
      subtitle: "INTEGRATION FOR GROWS",
      image: "/images/hero-3.jpg",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
      <section className="relative h-screen overflow-hidden">
        {/* Slides */}
        {slides.map((slide, index) => (
            <div
                key={slide.id}
                className={cn(
                    "absolute inset-0 transition-opacity duration-1000",
                    index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none",
                )}
            >
              <div className="absolute inset-0 bg-black/50 z-10" />
              <Image
                  src={slide.image}
                  alt="Hero background"
                  fill
                  priority={index === 0}
                  className="object-cover"
              />
              <div className="relative z-20 h-full flex items-center justify-center text-center">
                <div className="container mx-auto px-4">
                  <div className="max-w-3xl mx-auto">
                    <FadeIn>
                      <div className="mb-3 animate-fadeIn flex justify-center">
                        <Image src="/images/logo.png" alt="Integro" width={400} height={133} className="w-auto h-auto max-w-full" />
                      </div>
                      <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fadeIn animation-delay-200">
                        {slide.subtitle}
                      </p>
                      <Button size="lg" className="animate-fadeIn animation-delay-400 group" onClick={scrollToAbout}>
                        {dict.explore_services}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </FadeIn>
                  </div>
                </div>
              </div>
            </div>
        ))}

        {/* Combined Scroll Down and Slide Indicators */}
        <div className="absolute bottom-10 left-0 right-0 z-30">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center">
              {/* Slide Indicators */}
              <FadeIn>
                <div className="flex justify-center space-x-2 mb-6">
                  {slides.map((_, index) => (
                      <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={cn(
                              "w-2 h-2 rounded-full transition-all",
                              index === currentSlide ? "bg-white w-6" : "bg-white/50 hover:bg-white/80",
                          )}
                          aria-label={`Go to slide ${index + 1}`}
                      />
                  ))}
                </div>

                {/* Scroll Down Indicator */}
                <div className="flex flex-col items-center">
                  <button
                      onClick={scrollToAbout}
                      className="group flex flex-col items-center transition-all"
                      aria-label="Scroll down"
                  >
                  <span className="text-white/80 text-sm mb-2 group-hover:text-white transition-colors">
                    {dict.scroll_down || "아래로 스크롤하세요"}
                  </span>
                    <div className="bg-white/20 group-hover:bg-white/30 backdrop-blur-sm p-2 rounded-full animate-bounce transition-colors mt-4">
                      <ChevronDown className="h-5 w-5 text-white" />
                    </div>
                  </button>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
  )
}