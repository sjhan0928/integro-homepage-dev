import Image from "next/image"
import FadeIn from "./fade-in"

type Props = {
  dict: Record<string, any>
}

export function PartnersSection({ dict }: Props) {
  const partners = [
    {
      name: dict.partner_sk_gas,
      logo: "/images/partners/sk-gas-logo.png",
    },
    {
      name: dict.partner_sk_cnc,
      logo: "/images/partners/sk-cnc-logo.svg",
    },
    {
      name: dict.partner_lotte,
      logo: "/images/partners/lotte-logo.png",
    },
    {
      name: dict.partner_knoc,
      logo: "/images/partners/knoc-logo.png",
    },
    {
      name: dict.partner_petrolimex,
      logo: "/images/partners/petrolimex-logo.png",
    },
    {
      name: dict.partner_idis,
      logo: "/images/partners/idis-logo.svg",
    },
  ]

  return (
      <section id="partners" className="py-24 bg-background relative">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[150px] -left-[150px] w-[300px] h-[300px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
          <div className="absolute -bottom-[100px] -right-[100px] w-[250px] h-[250px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
        </div>

        <div className="container mx-auto px-8 relative z-10 max-w-7xl">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8 text-primary"
                >
                  <path d="M17 14h.01"></path>
                  <path d="M7 7h.01"></path>
                  <path d="M7 14h.01"></path>
                  <path d="M14 14h.01"></path>
                  <path d="M7 21h.01"></path>
                  <path d="M3 7h10v10H3z"></path>
                  <path d="M14 7h7v10h-7z"></path>
                  <path d="M7 3h10v4H7z"></path>
                  <path d="M7 17h10v4H7z"></path>
                </svg>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{dict.partners_title}</h2>
              <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {dict.partners_subtitle}
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner) => (
                <div
                    key={partner.name}
                    className="bg-white dark:bg-gray-800/50 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden border border-gray-100 dark:border-gray-700"
                >
                  <FadeIn>
                    <div className="p-6 flex items-center justify-center h-40 relative">
                      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative w-full h-full">
                        <Image
                            src={partner.logo}
                            alt={partner.name}
                            fill
                            className="object-contain p-2"
                        />
                      </div>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-700/50 p-4 text-center border-t border-gray-100 dark:border-gray-600 group-hover:bg-primary/10 transition-colors duration-300">
                      <h3 className="font-semibold text-lg">{partner.name}</h3>
                    </div>
                  </FadeIn>
                </div>
            ))}
          </div>
        </div>
      </section>
  )
}