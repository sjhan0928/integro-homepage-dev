import Image from "next/image"
import { Globe, Users, Code, Clock } from "lucide-react"
import FadeIn from "@/components/fade-in";

type Props = {
  dict: Record<string, any>
}

export function GlobalDevelopmentSection({ dict }: Props) {
  return (
      <section id="global-development" className="py-24 bg-muted/30 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[100px] left-[100px] w-[300px] h-[300px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
          <div className="absolute bottom-[100px] right-[100px] w-[200px] h-[200px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{dict.nav_global}</h2>
              <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {dict.global_center_desc}
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center max-w-7xl mx-auto px-8">
            <div className="order-2 lg:order-1">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <FadeIn>
                    <div className="bg-background/80 backdrop-blur-sm p-6 rounded-lg shadow-md">
                      <div className="flex items-center mb-4">
                        <div className="bg-primary/10 p-3 rounded-full mr-3">
                          <Users className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">{dict.global_professionals_title}</h3>
                      </div>
                      <p className="text-muted-foreground">{dict.global_professionals_desc}</p>
                    </div>
                  </FadeIn>

                  <FadeIn>
                    <div className="bg-background/80 backdrop-blur-sm p-6 rounded-lg shadow-md">
                      <div className="flex items-center mb-4">
                        <div className="bg-primary/10 p-3 rounded-full mr-3">
                          <Globe className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">{dict.global_capability_title}</h3>
                      </div>
                      <p className="text-muted-foreground">{dict.global_capability_desc}</p>
                    </div>
                  </FadeIn>

                  <FadeIn>
                    <div className="bg-background/80 backdrop-blur-sm p-6 rounded-lg shadow-md">
                      <div className="flex items-center mb-4">
                        <div className="bg-primary/10 p-3 rounded-full mr-3">
                          <Code className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">{dict.global_innovation_title}</h3>
                      </div>
                      <p className="text-muted-foreground">{dict.global_innovation_desc}</p>
                    </div>
                  </FadeIn>

                  <FadeIn>
                    <div className="bg-background/80 backdrop-blur-sm p-6 rounded-lg shadow-md">
                      <div className="flex items-center mb-4">
                        <div className="bg-primary/10 p-3 rounded-full mr-3">
                          <Clock className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">{dict.global_response_title}</h3>
                      </div>
                      <p className="text-muted-foreground">{dict.global_response_desc}</p>
                    </div>
                  </FadeIn>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <FadeIn>
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full"></div>
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full"></div>

                  <div className="relative rounded-lg overflow-hidden shadow-xl">
                    <Image
                        src="/images/vietnam-office.jpg"
                        alt="Integro Vietnam Development Center"
                        width={600}
                        height={450}
                        className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent mix-blend-overlay"></div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                      <div className="flex items-center">
                        <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full mr-3">
                          <Globe className="h-5 w-5 text-white" />
                        </div>
                        <p className="text-white font-medium">{dict.global_location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
  )
}