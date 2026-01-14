import Image from "next/image"
import { Lightbulb } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import FadeIn from "./fade-in"

type Props = {
  dict: Record<string, any>
}

export function VisionSection({ dict }: Props) {
  return (
      <section id="vision" className="py-24 bg-muted/30 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[100px] right-[100px] w-[300px] h-[300px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
          <div className="absolute bottom-[100px] left-[100px] w-[200px] h-[200px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <FadeIn>
            <div className="max-w-4xl mx-auto text-center mb-16">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
                <Lightbulb className="h-8 w-8 text-primary" />
              </div>

              <h2 className="text-4xl md:text-5xl font-bold mb-6">{dict.nav_vision}</h2>
              <div className="w-16 h-1 bg-primary mx-auto mb-10"></div>

              <div className="relative">
                <div className="absolute -top-6 -left-6 text-6xl text-primary/20 font-serif">"</div>
                <div className="absolute -bottom-6 -right-6 text-6xl text-primary/20 font-serif">"</div>

                <p className="text-xl md:text-2xl leading-relaxed text-foreground/90 italic">
                  {dict.vision_statement}
                </p>
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-8">
            <FadeIn>
              {/* Digital Transformation Card */}
              <Card className="border-none overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                      src="/images/digital-transformation.jpg"
                      alt="Digital Transformation"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white">{dict.vision_digital_title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground">
                    {dict.vision_digital_desc}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn>
              {/* Smart Operations Card */}
              <Card className="border-none overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                      src="/images/smart-operations.jpg"
                      alt="Smart Operations"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white">{dict.vision_smart_title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground">
                    {dict.vision_smart_desc}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn>
              {/* Sustainable Growth Card */}
              <Card className="border-none overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                      src="/images/sustainable-growth.jpg"
                      alt="Sustainable Growth"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white">{dict.vision_sustainable_title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground">
                    {dict.vision_sustainable_desc}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>
  )
}