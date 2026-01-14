"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { X, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import FadeIn from "./fade-in"

type Props = {
    dict: Record<string, any>
}

export function ProductsSection({ dict }: Props) {
    const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    type ProductType = {
        id: number
        title: string
        shortDesc: string
        image: string
        imageQuery?: string
        details: {
            intro: string
            features: string[]
            strengths: string[]
            additionalContent?: {
                title: string
                content: React.ReactNode
            }[]
        }
    }

    const products: ProductType[] = [
        {
            id: 1,
            title: "ISOD ERP",
            shortDesc: dict.product_isod_short,
            image: "/images/products/isod-erp.png",
            details: {
                intro: dict.product_isod_intro,
                features: [
                    dict.product_isod_feature1,
                    dict.product_isod_feature2,
                    dict.product_isod_feature3,
                    dict.product_isod_feature4,
                    dict.product_isod_feature5,
                    dict.product_isod_feature6,
                    dict.product_isod_feature7,
                ],
                strengths: [
                    dict.product_isod_strength1,
                    dict.product_isod_strength2,
                    dict.product_isod_strength3,
                    dict.product_isod_strength4,
                ],
            },
        },
        {
            id: 2,
            title: "In2On",
            shortDesc: dict.product_in2on_short,
            image: "/images/products/in2on.png",
            details: {
                intro: dict.product_in2on_intro,
                features: [
                    dict.product_in2on_feature1,
                    dict.product_in2on_feature2,
                    dict.product_in2on_feature3,
                    dict.product_in2on_feature4,
                    dict.product_in2on_feature5,
                    dict.product_in2on_feature6,
                ],
                strengths: [
                    dict.product_in2on_strength1,
                    dict.product_in2on_strength2,
                    dict.product_in2on_strength3,
                    dict.product_in2on_strength4,
                ],
            },
        },
        {
            id: 3,
            title: "Intemall",
            shortDesc: dict.product_intemall_short,
            image: "/images/products/intemall.png",
            details: {
                intro: dict.product_intemall_intro,
                features: [
                    dict.product_intemall_feature1,
                    dict.product_intemall_feature2,
                    dict.product_intemall_feature3,
                    dict.product_intemall_feature4,
                    dict.product_intemall_feature5,
                    dict.product_intemall_feature6,
                    dict.product_intemall_feature7,
                    dict.product_intemall_feature8,
                    dict.product_intemall_feature9,
                    dict.product_intemall_feature10,
                    dict.product_intemall_feature11,
                    dict.product_intemall_feature12,
                ],
                strengths: [
                    dict.product_intemall_strength1,
                    dict.product_intemall_strength2,
                    dict.product_intemall_strength3,
                    dict.product_intemall_strength4,
                ],
                additionalContent: [
                    {
                        title: dict.product_intemall_content1_title,
                        content: (
                            <div className="mb-4">
                                <p className="text-lg font-medium mb-2">{dict.product_intemall_content1_message}</p>
                                <p>{dict.product_intemall_content1_desc}</p>
                            </div>
                        ),
                    },
                    {
                        title: dict.product_intemall_content2_title,
                        content: (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead>
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            {dict.product_intemall_content2_industry}
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            {dict.product_intemall_content2_application}
                                        </th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                    <tr>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_industry1}</td>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_application1}</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_industry2}</td>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_application2}</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_industry3}</td>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_application3}</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_industry4}</td>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_application4}</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_industry5}</td>
                                        <td className="px-4 py-2">{dict.product_intemall_content2_application5}</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        ),
                    },
                    /*{
                        title: "슬로건",
                        content: (
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Build your market, grow your community – Intemall.</li>
                                <li>From Sellers to Services, One Platform.</li>
                                <li>디지털 마켓의 모든 시작은, Intemall에서.</li>
                            </ul>
                        ),
                    },*/
                ],
            },
        },
    ]

    const openModal = (product: ProductType) => {
        setSelectedProduct(product)
        setIsModalOpen(true)
        document.body.style.overflow = "hidden"
    }

    const closeModal = () => {
        setIsModalOpen(false)
        document.body.style.overflow = ""
    }

    return (
        <section id="products" className="py-24 bg-background relative">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[100px] right-[100px] w-[300px] h-[300px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
                <div className="absolute bottom-[100px] left-[100px] w-[200px] h-[200px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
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
                                <path d="m7.5 4.27 9 5.15"></path>
                                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
                                <path d="m3.3 7 8.7 5 8.7-5"></path>
                                <path d="M12 22V12"></path>
                            </svg>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">{dict.products_title}</h2>
                        <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            {dict.products_subtitle}
                        </p>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-8">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white dark:bg-gray-800/50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                            onClick={() => openModal(product)}
                        >
                            <FadeIn>
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={product.image || "/placeholder.svg"}
                                        alt={product.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                        <h3 className="text-xl font-bold text-white">{product.title}</h3>
                                        <p className="text-sm text-white/80">{product.shortDesc}</p>
                                    </div>
                                </div>
                                <div className="p-5 min-h-30">
                                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{product.details.intro}</p>
                                    <div className="relative bottom-0 right-0 text-right">
                                        <span className="text-primary text-sm font-medium inline-flex items-center">
                                            {dict.view_more}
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
                                </div>
                            </FadeIn>
                        </div>
                    ))}
                </div>
            </div>

            {/* Product Detail Modal */}
            {isModalOpen && selectedProduct && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                    onClick={closeModal}
                >
                    <div
                        className="bg-background rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <FadeIn>
                            <div className="sticky top-0 flex justify-between items-center p-6 bg-background z-10 border-b">
                                <div>
                                    <h3 className="text-2xl font-bold">{selectedProduct.title}</h3>
                                    <p className="">{selectedProduct.shortDesc}</p>
                                </div>
                                <button
                                    onClick={closeModal}
                                    className="rounded-full p-2 hover:bg-muted transition-colors"
                                    aria-label="Close modal"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>
                        </FadeIn>

                        <div className="p-6">
                            <FadeIn>
                                <div className="relative h-80 rounded-lg overflow-hidden mb-6">
                                    <Image
                                        src={selectedProduct.image || "/placeholder.svg"}
                                        alt={selectedProduct.title}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                </div>
                            </FadeIn>

                            <div className="space-y-8">
                                <FadeIn>
                                    <div>
                                        <h4 className="text-xl font-semibold mb-3">{dict.product_intro_title}</h4>
                                        <p className="leading-relaxed">{selectedProduct.details.intro}</p>
                                    </div>
                                </FadeIn>

                                <FadeIn>
                                    <div>
                                        <h4 className="text-xl font-semibold mb-3">{dict.product_features_title}</h4>
                                        <ul className="grid grid-cols-1 md:grid-cols-1 gap-2">
                                            {selectedProduct.details.features.map((feature, index) => (
                                                <li key={index} className="flex items-start">
                                                    <span className="text-primary mr-2">•</span>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </FadeIn>

                                <FadeIn>
                                    <div>
                                        <h4 className="text-xl font-semibold mb-3">{dict.product_strengths_title}</h4>
                                        <ul className="space-y-2">
                                            {selectedProduct.details.strengths.map((strength, index) => (
                                                <li key={index} className="flex items-start">
                                                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                                                    <span>{strength}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </FadeIn>

                                {selectedProduct.details.additionalContent && (
                                    <FadeIn>
                                        <div className="space-y-8">
                                            {selectedProduct.details.additionalContent.map((section, index) => (
                                                <div key={index}>
                                                    <h4 className="text-xl font-semibold mb-3">{section.title}</h4>
                                                    {section.content}
                                                </div>
                                            ))}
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
                    </div>
                </div>
            )}
        </section>
    )
}
