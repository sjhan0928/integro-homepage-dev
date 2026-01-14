"use client"

import { useState } from "react"
import Image from "next/image"
import { PortfolioDetailModal, type PortfolioItemType } from "@/components/portfolio-detail-modal"
import { Button } from "@/components/ui/button"
import portfolioData from "@/data/portfolios.json"
import { usePathname } from "next/navigation"
import { useLocalization } from "@/hooks/useLocalization"
import FadeIn from "./fade-in"

type Props = {
    dict: Record<string, any>
}

export function PortfolioSection({ dict }: Props) {
    const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItemType | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [showAll, setShowAll] = useState(false)

    // 현재 언어 코드 확인 (URL 경로에서 추출)
    const pathname = usePathname()
    const lang = pathname.split('/')[1] as 'ko' | 'en'
    const { t } = useLocalization(lang)

    // portfolio-section.tsx 파일의 데이터 가공 부분을 수정
    const localizedPortfolios = portfolioData.map(item => {
        const hasLocalizedData = typeof item.title === 'object' && item.title !== null

        return {
            ...item,
            title: hasLocalizedData ? item.title[lang] : item.title,
            customer: hasLocalizedData ? item.customer[lang] : item.customer,
            category: hasLocalizedData ? item.category[lang] : item.category,
            tags: hasLocalizedData ? item.tags[lang] : item.tags,
            description: hasLocalizedData ? item.description[lang] : item.description,
            details: hasLocalizedData ? {
                ...item.details,
                intro: item.details.intro?.[lang] || item.details.intro,
                scope: item.details.scope?.[lang] || item.details.scope,
                mainTasks: item.details.mainTasks?.[lang] || item.details.mainTasks,
                // focus와 additionalContent는 선택적 필드이므로 옵셔널 체이닝 사용
                focus: item.details.focus?.[lang] || item.details.focus || [],
                additionalContent: item.details.additionalContent?.[lang] || item.details.additionalContent
            } : {
                ...item.details,
                // focus가 없는 경우 빈 배열 제공
                focus: item.details.focus || []
            }
        }
    })

    const displayItems = showAll ? localizedPortfolios : localizedPortfolios.slice(0, 6)

    const openPortfolioDetail = (portfolio: PortfolioItemType) => {
        setSelectedPortfolio(portfolio)
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
    }

    return (
        <section id="portfolio" className="py-24 bg-muted/30 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[150px] right-[150px] w-[300px] h-[300px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
                <div className="absolute bottom-[100px] left-[100px] w-[200px] h-[200px] rounded-full bg-primary/5 dark:bg-primary/10"></div>
            </div>

            <div className="container max-w-7xl mx-auto px-8 relative z-10">
                <FadeIn>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">{dict.portfolio_title}</h2>
                        <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            {dict.portfolio_subtitle}
                        </p>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {displayItems.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white dark:bg-gray-800/50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                            onClick={() => openPortfolioDetail(item)}
                        >
                            <FadeIn>
                                {/* Image at the top */}
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={item.image || "/placeholder.svg"}
                                        alt={t(item.title)}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Content below the image */}
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-4">{t(item.title)}</h3>

                                    {/* Development details */}
                                    <div className="space-y-1 mb-3">
                                        <p>
                                            <span className="text-muted-foreground">{dict.portfolio_client}: </span>
                                            {t(item.customer)}
                                        </p>
                                        {item.related_technology && (
                                            <p>
                                                <span className="text-muted-foreground">{dict.portfolio_tech}: </span>
                                                {item.related_technology}
                                            </p>
                                        )}
                                    </div>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm border border-muted-foreground/30 text-muted-foreground">
                                            {t(item.category)}
                                        </span>
                                        {(t(item.tags) as string[]).map((tag, tagIndex) => (
                                            <span
                                                key={tagIndex}
                                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm border border-muted-foreground/30 text-muted-foreground"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Description */}
                                    <p className="text-muted-foreground line-clamp-3">{t(item.description)}</p>
                                </div>
                            </FadeIn>
                        </div>
                    ))}
                </div>

                {/* 더보기/줄이기 버튼 */}
                <FadeIn>
                    <div className="flex justify-center mt-12">
                        {!showAll && portfolioData.length > 6 ? (
                            <Button onClick={() => setShowAll(true)} variant="outline" className="px-8 py-6 text-lg">
                                {dict.portfolio_show_more}
                            </Button>
                        ) : (
                            portfolioData.length > 6 && (
                                <Button onClick={() => setShowAll(false)} variant="outline" className="px-8 py-6 text-lg">
                                    {dict.portfolio_show_less}
                                </Button>
                            )
                        )}
                    </div>
                </FadeIn>
            </div>

            {/* Portfolio Detail Modal */}
            <PortfolioDetailModal
                isOpen={isModalOpen}
                onClose={closeModal}
                portfolio={selectedPortfolio}
                dict={dict}
                lang={lang}
            />
        </section>
    )
}