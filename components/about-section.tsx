"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { CircleIcon, GlobeIcon, ServerIcon } from "lucide-react"
import FadeIn from "@/components/fade-in";

type Props = {
  dict: Record<string, any>
}

export function AboutSection({ dict }: Props) {
  return (
      <section id="about" className="py-24 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[300px] -left-[300px] w-[600px] h-[600px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
          <div className="absolute -bottom-[200px] -right-[200px] w-[500px] h-[500px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
        </div>

        <div className="container mx-auto px-8 relative z-10 max-w-7xl">
          {/* Clean, minimalist title section */}
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{dict.nav_about}</h2>
              <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {dict.about_company_desc}
              </p>
            </FadeIn>
          </div>

          {/* Layout design */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left side - Image with overlay, no floating cards */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <FadeIn>
                  <div className="aspect-w-4 aspect-h-3 relative">
                    <Image
                        src="/images/about-image-new.jpg"
                        alt="Integro Company"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent mix-blend-overlay"></div>
                  </div>
                </FadeIn>
              </div>
            </div>

            {/* Right side - Content */}
            <div className="lg:col-span-7">
              <Card className="border-none shadow-xl bg-background/70 backdrop-blur-sm">
                <CardContent className="p-8">
                  <FadeIn>
                    <div className="space-y-10">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-full mt-1">
                          <ServerIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{dict.about_erp_title}</h3>
                          <p className="text-muted-foreground">
                            {dict.about_erp_desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-full mt-1">
                          <CircleIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{dict.about_resource_title}</h3>
                          <p className="text-muted-foreground">
                            {dict.about_resource_desc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-full mt-1">
                          <GlobeIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">{dict.about_global_title}</h3>
                          <p className="text-muted-foreground">
                            {dict.about_global_desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
  )
}