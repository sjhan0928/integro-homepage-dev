import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { VisionSection } from "@/components/vision-section"
import { ServicesDetailedSection } from "@/components/services-detailed-section"
import { GlobalDevelopmentSection } from "@/components/global-development-section"
import { PartnersSection } from "@/components/partners-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { Footer } from "@/components/footer"
import {getDictionary} from "@/app/[lang]/dictionaries";
import { ProductsSection } from "@/components/products-section"

export default async function Home({
  params,
}: {
    params: Promise<{ lang: 'en' | 'ko' }>
}) {
  const {lang} = await params
  const dict = await getDictionary(lang) // en

  return (
    <main className="min-h-screen bg-background">
      <Header dict={dict}/>
      <HeroSection dict={dict}/>
      <AboutSection dict={dict}/>
      <VisionSection dict={dict}/>
      <ProductsSection dict={dict}/>
      <ServicesDetailedSection dict={dict}/>
      <GlobalDevelopmentSection dict={dict}/>
      <PartnersSection dict={dict}/>
      <PortfolioSection dict={dict}/>
      <Footer dict={dict}/>
    </main>
  )
}
