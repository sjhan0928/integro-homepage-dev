"use client"

import { useState } from "react"
import Image from "next/image"
import {
  BarChart4,
  Building2,
  Code,
  CheckCircle2,
  FileCheck,
  LineChart,
  type LucideIcon,
  PuzzleIcon as PuzzlePiece,
  ShieldCheck,
  ShoppingBag,
  Video, FileCode2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import FadeIn from "./fade-in"

type Props = {
  dict: Record<string, any>
}

type ServiceType = {
  id: number
  title: string
  displayTitle: string
  description: string
  icon: LucideIcon
  image: string
  benefits?: string[] // 추가
  industries?: string // 추가
  technologies?: string // 추가
  process?: { title: string; description: string }[] // 추가
  cases?: { company: string; result: string }[] // 추가
  implementationProcess?: { step: number; title: string; description: string }[] // 추가
  caseStudies?: { companyType: string; result: string }[] // 추가
}

export function ServicesDetailedSection({ dict }: Props) {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (service: ServiceType) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  const services: ServiceType[] = [
    {
      id: 1,
      title: dict.service_consulting_title,
      displayTitle: dict.service_consulting_display,
      description: dict.service_consulting_desc,
      icon: Building2,
      image: "/images/service-consulting.jpg",
      benefits: [
        dict.service_consulting_benefits1,
        dict.service_consulting_benefits2,
        dict.service_consulting_benefits3,
        dict.service_consulting_benefits4,
        dict.service_consulting_benefits5,
      ],
      industries: dict.service_consulting_industries,
      technologies: dict.service_consulting_technologies,
      process: [
        {
          title: dict.service_consulting_process1_title,
          description: dict.service_consulting_process1_desc,
        },
        {
          title: dict.service_consulting_process2_title,
          description: dict.service_consulting_process2_desc,
        },
        {
          title: dict.service_consulting_process3_title,
          description: dict.service_consulting_process3_desc,
        },
        {
          title: dict.service_consulting_process4_title,
          description: dict.service_consulting_process4_desc,
        },
        {
          title: dict.service_consulting_process5_title,
          description: dict.service_consulting_process5_desc,
        },
      ],
      cases: [
        {
          company: dict.service_consulting_case1_company,
          result: dict.service_consulting_case1_result,
        },
        {
          company: dict.service_consulting_case2_company,
          result: dict.service_consulting_case2_result,
        },
        {
          company: dict.service_consulting_case3_company,
          result: dict.service_consulting_case3_result,
        },
      ],
    },
    {
      id: 2,
      title: dict.service_integration_title,
      displayTitle: dict.service_integration_display,
      description: dict.service_integration_desc,
      icon: PuzzlePiece,
      image: "/images/service-integration.jpg",
      benefits: [
        dict.service_integration_benefits1,
        dict.service_integration_benefits2,
        dict.service_integration_benefits3,
        dict.service_integration_benefits4,
        dict.service_integration_benefits5,
      ],
      industries: dict.service_integration_industries,
      technologies: dict.service_integration_technologies,
      process: [
        {
          title: dict.service_integration_process1_title,
          description: dict.service_integration_process1_desc,
        },
        {
          title: dict.service_integration_process2_title,
          description: dict.service_integration_process2_desc,
        },
        {
          title: dict.service_integration_process3_title,
          description: dict.service_integration_process3_desc,
        },
        {
          title: dict.service_integration_process4_title,
          description: dict.service_integration_process4_desc,
        },
        {
          title: dict.service_integration_process5_title,
          description: dict.service_integration_process5_desc,
        },
      ],
      cases: [
        {
          company: dict.service_integration_case1_company,
          result: dict.service_integration_case1_result,
        },
        {
          company: dict.service_integration_case2_company,
          result: dict.service_integration_case2_result,
        },
        {
          company: dict.service_integration_case3_company,
          result: dict.service_integration_case3_result,
        },
      ],
    },
    {
      id: 3,
      title: dict.service_erp_title,
      displayTitle: dict.service_erp_display,
      description: dict.service_erp_desc,
      icon: FileCode2,
      image: "/images/service-erp.jpg",
      benefits: [
        dict.service_erp_benefits1,
        dict.service_erp_benefits2,
        dict.service_erp_benefits3,
        dict.service_erp_benefits4,
        dict.service_erp_benefits5,
      ],
      industries: dict.service_erp_industries,
      technologies: dict.service_erp_technologies,
      process: [
        {
          title: dict.service_erp_process1_title,
          description: dict.service_erp_process1_desc,
        },
        {
          title: dict.service_erp_process2_title,
          description: dict.service_erp_process2_desc,
        },
        {
          title: dict.service_erp_process3_title,
          description: dict.service_erp_process3_desc,
        },
        {
          title: dict.service_erp_process4_title,
          description: dict.service_erp_process4_desc,
        },
        {
          title: dict.service_erp_process5_title,
          description: dict.service_erp_process5_desc,
        },
        {
          title: dict.service_erp_process6_title,
          description: dict.service_erp_process6_desc,
        },
      ],
      cases: [
        {
          company: dict.service_erp_case1_company,
          result: dict.service_erp_case1_result,
        },
        {
          company: dict.service_erp_case2_company,
          result: dict.service_erp_case2_result,
        },
        {
          company: dict.service_erp_case3_company,
          result: dict.service_erp_case3_result,
        },
      ],
    },
    {
      id: 4,
      title: dict.service_ecommerce_title,
      displayTitle: dict.service_ecommerce_display,
      description: dict.service_ecommerce_desc,
      icon: ShoppingBag,
      image: "/images/service-ecommerce.jpg",
      benefits: [
        dict.service_ecommerce_benefits1,
        dict.service_ecommerce_benefits2,
        dict.service_ecommerce_benefits3,
        dict.service_ecommerce_benefits4,
        dict.service_ecommerce_benefits5,
      ],
      industries: dict.service_ecommerce_industries,
      technologies: dict.service_ecommerce_technologies,
      process: [
        {
          title: dict.service_ecommerce_process1_title,
          description: dict.service_ecommerce_process1_desc,
        },
        {
          title: dict.service_ecommerce_process2_title,
          description: dict.service_ecommerce_process2_desc,
        },
        {
          title: dict.service_ecommerce_process3_title,
          description: dict.service_ecommerce_process3_desc,
        },
        {
          title: dict.service_ecommerce_process4_title,
          description: dict.service_ecommerce_process4_desc,
        },
        {
          title: dict.service_ecommerce_process5_title,
          description: dict.service_ecommerce_process5_desc,
        },
        {
          title: dict.service_ecommerce_process6_title,
          description: dict.service_ecommerce_process6_desc,
        },
      ],
      cases: [
        {
          company: dict.service_ecommerce_case1_company,
          result: dict.service_ecommerce_case1_result,
        },
        {
          company: dict.service_ecommerce_case2_company,
          result: dict.service_ecommerce_case2_result,
        },
        {
          company: dict.service_ecommerce_case3_company,
          result: dict.service_ecommerce_case3_result,
        },
      ],
    },
    {
      id: 5,
      title: dict.service_cctv_title,
      displayTitle: dict.service_cctv_display,
      description: dict.service_cctv_desc,
      icon: Video,
      image: "/images/service-cctv.jpg",
      benefits: [
        dict.service_cctv_benefits1,
        dict.service_cctv_benefits2,
        dict.service_cctv_benefits3,
        dict.service_cctv_benefits4,
        dict.service_cctv_benefits5,
      ],
      industries: dict.service_cctv_industries,
      technologies: dict.service_cctv_technologies,
      process: [
        {
          title: dict.service_cctv_process1_title,
          description: dict.service_cctv_process1_desc,
        },
        {
          title: dict.service_cctv_process2_title,
          description: dict.service_cctv_process2_desc,
        },
        {
          title: dict.service_cctv_process3_title,
          description: dict.service_cctv_process3_desc,
        },
        {
          title: dict.service_cctv_process4_title,
          description: dict.service_cctv_process4_desc,
        },
        {
          title: dict.service_cctv_process5_title,
          description: dict.service_cctv_process5_desc,
        },
        {
          title: dict.service_cctv_process6_title,
          description: dict.service_cctv_process6_desc,
        },
      ],
      cases: [
        {
          company: dict.service_cctv_case1_company,
          result: dict.service_cctv_case1_result,
        },
        {
          company: dict.service_cctv_case2_company,
          result: dict.service_cctv_case2_result,
        },
        {
          company: dict.service_cctv_case3_company,
          result: dict.service_cctv_case3_result,
        },
      ],
    },
    {
      id: 6,
      title: dict.service_bi_title,
      displayTitle: dict.service_bi_display,
      description: dict.service_bi_desc,
      icon: BarChart4,
      image: "/images/service-bi.jpg",
      benefits: [
        dict.service_bi_benefits1,
        dict.service_bi_benefits2,
        dict.service_bi_benefits3,
        dict.service_bi_benefits4,
        dict.service_bi_benefits5,
      ],
      industries: dict.service_bi_industries,
      technologies: dict.service_bi_technologies,
      process: [
        {
          title: dict.service_bi_process1_title,
          description: dict.service_bi_process1_desc,
        },
        {
          title: dict.service_bi_process2_title,
          description: dict.service_bi_process2_desc,
        },
        {
          title: dict.service_bi_process3_title,
          description: dict.service_bi_process3_desc,
        },
        {
          title: dict.service_bi_process4_title,
          description: dict.service_bi_process4_desc,
        },
        {
          title: dict.service_bi_process5_title,
          description: dict.service_bi_process5_desc,
        },
        {
          title: dict.service_bi_process6_title,
          description: dict.service_bi_process6_desc,
        },
      ],
      cases: [
        {
          company: dict.service_bi_case1_company,
          result: dict.service_bi_case1_result,
        },
        {
          company: dict.service_bi_case2_company,
          result: dict.service_bi_case2_result,
        },
        {
          company: dict.service_bi_case3_company,
          result: dict.service_bi_case3_result,
        },
      ],
    },
    /*{
      id: 7,
      title: dict.service_security_title,
      displayTitle: dict.service_security_display,
      description: dict.service_security_desc,
      icon: ShieldCheck,
      image: "/images/service-security.jpg",
      benefits: [
        dict.service_security_benefits1,
        dict.service_security_benefits2,
        dict.service_security_benefits3,
        dict.service_security_benefits4,
        dict.service_security_benefits5,
      ],
      industries: dict.service_security_industries,
      technologies: dict.service_security_technologies,
      process: [
        {
          title: dict.service_security_process1_title,
          description: dict.service_security_process1_desc,
        },
        {
          title: dict.service_security_process2_title,
          description: dict.service_security_process2_desc,
        },
        {
          title: dict.service_security_process3_title,
          description: dict.service_security_process3_desc,
        },
        {
          title: dict.service_security_process4_title,
          description: dict.service_security_process4_desc,
        },
        {
          title: dict.service_security_process5_title,
          description: dict.service_security_process5_desc,
        },
        {
          title: dict.service_security_process6_title,
          description: dict.service_security_process6_desc,
        },
      ],
      cases: [
        {
          company: dict.service_security_case1_company,
          result: dict.service_security_case1_result,
        },
        {
          company: dict.service_security_case2_company,
          result: dict.service_security_case2_result,
        },
        {
          company: dict.service_security_case3_company,
          result: dict.service_security_case3_result,
        },
      ],
    },*/
  ];

  // Only show 6 services as requested
  const displayedServices = services.slice(0, 6)

  return (
      <section id="services" className="py-24 bg-background relative">
        {/* 배경 장식 요소 */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[200px] -right-[200px] w-[400px] h-[400px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
          <div className="absolute -bottom-[150px] -left-[150px] w-[300px] h-[300px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
        </div>

        <div className="container max-w-7xl mx-auto px-4 relative z-10 px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{dict.services_title}</h2>
              <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {dict.services_subtitle}
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
                <Card
                    key={service.id}
                    className="border-none overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                    onClick={() => openModal(service)}
                >
                  <FadeIn>
                    <div className="relative h-52 overflow-hidden">
                      <Image
                          src={service.image}
                          alt={service.displayTitle}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
                    </div>
                    <CardContent className="p-6 relative">
                      <div className="absolute -top-16 left-6 bg-primary/90 p-3 rounded-lg shadow-md">
                        <service.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 mt-2">{service.displayTitle}</h3>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-3">{service.description}</p>
                      <div className="flex justify-end">
                      <span className="text-primary text-sm font-medium inline-flex items-center">{dict.view_more}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 ml-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                      </div>
                    </CardContent>
                  </FadeIn>
                </Card>
            ))}
          </div>
        </div>

        {/* 서비스 상세 모달 */}
        <Modal isOpen={isModalOpen} onClose={closeModal}>
          {selectedService && (
              <div className="flex flex-col">
                <FadeIn>
                  <div className="relative h-64 md:h-80 w-full mb-6 rounded-lg overflow-hidden">
                    <Image
                        src={selectedService.image}
                        alt={selectedService.displayTitle}
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center">
                        <div className="bg-primary/20 backdrop-blur-sm p-3 rounded-full mr-4">
                          <selectedService.icon className="h-6 w-6 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-white">{selectedService.title}</h2>
                      </div>
                    </div>
                  </div>
                </FadeIn>

                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <FadeIn>
                    <p className="text-lg mb-8">{selectedService.description}</p>
                  </FadeIn>

                  {/* 주요 장점 섹션 */}
                  {selectedService.benefits && (
                      <FadeIn>
                        <div className="mb-8">
                          <h3 className="text-xl font-bold mb-4 flex items-center">
                            <CheckCircle2 className="mr-2 h-5 w-5 text-primary" />
                            {dict.service_benefits_title}
                          </h3>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-6">
                            {selectedService.benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-center">
                                  <span className="text-primary mr-2">•</span>
                                  <span>{benefit}</span>
                                </li>
                            ))}
                          </ul>
                        </div>
                      </FadeIn>
                  )}

                  {/* 대상 산업 섹션 */}
                  {selectedService.industries && (
                      <FadeIn>
                        <div className="mb-8">
                          <h3 className="text-xl font-bold mb-4 flex items-center">
                            <Building2 className="mr-2 h-5 w-5 text-primary" />
                            {dict.service_industries_title}
                          </h3>
                          <p className="bg-primary/10 text-primary rounded-lg px-4 py-2">
                            {selectedService.industries}
                          </p>
                        </div>
                      </FadeIn>
                  )}

                  {/* 주요 기술 섹션 */}
                  {selectedService.technologies && (
                      <FadeIn>
                        <div className="mb-8">
                          <h3 className="text-xl font-bold mb-4 flex items-center">
                            <Code className="mr-2 h-5 w-5 text-primary" />
                            {dict.service_technologies_title}
                          </h3>
                          <div className="bg-muted/50 p-4 rounded-lg">
                            <p>{selectedService.technologies}</p>
                          </div>
                        </div>
                      </FadeIn>
                  )}

                  {/* 구현 프로세스 섹션 */}
                  {selectedService.process && (
                      <FadeIn>
                        <div className="mb-8">
                          <h3 className="text-xl font-bold mb-4 flex items-center">
                            <LineChart className="mr-2 h-5 w-5 text-primary" />
                            {dict.service_process_title}
                          </h3>
                          <div className="relative">
                            {/* 타임라인 라인 */}
                            <div className="absolute left-[21px] top-0 h-full w-[2px] bg-primary/20"></div>

                            {/* 프로세스 단계 */}
                            <div className="space-y-6 relative">
                              {selectedService.process.map((step, idx) => (
                                  <div key={idx} className="flex items-start pl-12 relative">
                                    <div className="absolute left-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-semibold">
                                      {idx + 1}
                                    </div>
                                    <div>
                                      <h4 className="font-semibold text-lg">{step.title}</h4>
                                      <p className="text-muted-foreground">{step.description}</p>
                                    </div>
                                  </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </FadeIn>
                  )}

                  {/* 구현 사례 섹션 */}
                  {selectedService.cases && (
                      <FadeIn>
                        <div className="mb-8">
                          <h3 className="text-xl font-bold mb-4 flex items-center">
                            <FileCheck className="mr-2 h-5 w-5 text-primary" />
                            {dict.service_case_studies_title}
                          </h3>
                          <div className="space-y-4">
                            {selectedService.cases.map((caseStudy, idx) => (
                                <div key={idx} className="bg-muted/30 p-4 rounded-lg">
                                  <h4 className="font-semibold text-base mb-1">{caseStudy.company}</h4>
                                  <p className="text-muted-foreground">{caseStudy.result}</p>
                                </div>
                            ))}
                          </div>
                        </div>
                      </FadeIn>
                  )}
                </div>

                <FadeIn>
                  <div className="mt-8 flex justify-end">
                    <Button onClick={closeModal}>{dict.close}</Button>
                  </div>
                </FadeIn>
              </div>
          )}
        </Modal>
      </section>
  )
}