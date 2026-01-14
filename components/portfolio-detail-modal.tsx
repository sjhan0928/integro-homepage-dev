"use client"
import Image from "next/image"
import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { useLocalization } from "@/hooks/useLocalization"
import FadeIn from "./fade-in"

// 다국어 지원을 위한 타입 확장
export type LocalizedString = string | { ko: string; en: string }
export type LocalizedArray = string[] | { ko: string[]; en: string[] }

export type PortfolioItemType = {
    id: number
    title: LocalizedString
    customer: LocalizedString
    related_technology?: string
    category: LocalizedString
    tags: LocalizedArray
    description: LocalizedString
    image: string
    imageQuery?: string
    additionalImages?: { src: string; alt: string; query?: string }[]
    details: {
        intro: LocalizedString
        scope: LocalizedArray
        mainTasks: LocalizedArray
        focus: LocalizedArray
        campaigns?: { title: string; url: string }[]
        additionalContent?: LocalizedString
    }
}

interface PortfolioDetailModalProps {
    isOpen: boolean
    onClose: () => void
    portfolio: PortfolioItemType | null
    dict: Record<string, any>
    lang: 'ko' | 'en'
}

export function PortfolioDetailModal({ isOpen, onClose, portfolio, dict, lang }: PortfolioDetailModalProps) {
    const { t } = useLocalization(lang)
    if (!portfolio) return null

    return (
        <>
            {/* 스타일 추가 */}
            <style jsx global>{`
                .modal_header > div:first-child {
                  display: none !important;
                }
            `}</style>
            <Modal isOpen={isOpen} onClose={onClose} className="max-w-6xl modal_header">
                <div className="p-2">
                    {/* 상단에 sticky 헤더로 제목과 닫기 버튼 배치 */}
                    <div className="sticky top-0 z-50 flex items-center justify-between py-4 px-2 bg-background border-b mb-6 w-full">
                        <FadeIn>
                            <h2 className="text-2xl font-extrabold text-primary truncate pr-4">{t(portfolio.title)}</h2>
                        </FadeIn>
                        <FadeIn>
                            <Button variant="ghost" size="sm" onClick={onClose} className="h-9 w-9 p-0 flex-shrink-0">
                                <span className="sr-only">{dict.close}</span>
                                <svg
                                    width="15"
                                    height="15"
                                    viewBox="0 0 15 15"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                >
                                    <path
                                        d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
                                        fill="currentColor"
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                    ></path>
                                </svg>
                            </Button>
                        </FadeIn>
                    </div>

                    {/* 본문 내용 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        {/* 이미지 컨테이너 - 전체 크기로 수정 */}
                        <FadeIn>
                            <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-muted">
                                <Image
                                    src={portfolio.image || "/placeholder.svg"}
                                    alt={typeof portfolio.title === 'string' ? portfolio.title : portfolio.title[lang]}
                                    fill
                                    className="object-contain"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                                    priority
                                />
                            </div>
                        </FadeIn>

                        {/* 기본 정보 부분 */}
                        <FadeIn>
                            <div className="flex flex-col justify-between">
                                <div>
                                    <div className="space-y-2 mb-4">
                                        <p>
                                            <span className="text-muted-foreground">{dict.portfolio_client}: </span>
                                            {t(portfolio.customer)}
                                        </p>
                                        {portfolio.related_technology && (
                                            <p>
                                                <span className="text-muted-foreground">{dict.portfolio_tech}: </span>
                                                {portfolio.related_technology}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mb-4">
                                        <div className="flex flex-wrap gap-2 items-center">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm border border-muted-foreground/30 text-muted-foreground">
                                                {t(portfolio.category)}
                                            </span>
                                            {Array.isArray(portfolio.tags) && portfolio.tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm border border-muted-foreground/30 text-muted-foreground"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <p className="text-muted-foreground mt-4">{t(portfolio.description)}</p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* 프로젝트 상세 정보 */}
                    <div className="border-t pt-6 space-y-6">
                        <FadeIn>
                            <h3 className="text-xl font-bold">{dict.portfolio_detail_title}</h3>
                        </FadeIn>

                        <FadeIn>
                            <div>
                                <h4 className="font-semibold mb-2">1) {dict.portfolio_intro_title}</h4>
                                <p className="text-muted-foreground">{t(portfolio.details.intro)}</p>
                            </div>
                        </FadeIn>

                        <FadeIn>
                            <div>
                                <h4 className="font-semibold mb-2">2) {dict.portfolio_scope_title}</h4>
                                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                    {Array.isArray(portfolio.details.scope) && portfolio.details.scope.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </FadeIn>

                        <FadeIn>
                            <div>
                                <h4 className="font-semibold mb-2">3) {dict.portfolio_tasks_title}</h4>
                                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                    {Array.isArray(portfolio.details.mainTasks) && portfolio.details.mainTasks.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </FadeIn>

                        {t(portfolio.details.focus) && (t(portfolio.details.focus) as string[]).length > 0 && (
                            <FadeIn>
                                <div>
                                    <h4 className="font-semibold mb-2">4) {dict.portfolio_focus_title}</h4>
                                    <div className="space-y-2 text-muted-foreground">
                                        {Array.isArray(portfolio.details.focus) && portfolio.details.focus.map((item, index) => (
                                            <p key={index}>{item}</p>
                                        ))}
                                    </div>
                                </div>
                            </FadeIn>
                        )}

                        {portfolio.details.campaigns && portfolio.details.campaigns.length > 0 && (
                            <FadeIn>
                                <div>
                                    <h4 className="font-semibold mb-2">5) {dict.portfolio_campaigns_title}</h4>
                                    <ul className="space-y-2 text-muted-foreground">
                                        {portfolio.details.campaigns.map((campaign, index) => (
                                            <li key={index} className="flex items-center">
                                                <ExternalLink className="h-4 w-4 mr-2 flex-shrink-0" />
                                                <a
                                                    href={campaign.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-primary hover:underline"
                                                >
                                                    {campaign.title || campaign.url}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </FadeIn>
                        )}

                        {portfolio.details.additionalContent && (
                            <FadeIn>
                                <div className="text-muted-foreground">
                                    <p>{t(portfolio.details.additionalContent)}</p>
                                </div>
                            </FadeIn>
                        )}
                    </div>

                    <FadeIn>
                        <div className="mt-8 flex justify-end">
                            <Button onClick={onClose}>{dict.close}</Button>
                        </div>
                    </FadeIn>
                </div>
            </Modal>
        </>
    )
}