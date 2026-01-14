'use client'

import { useEffect, useRef, useState } from 'react'

interface FadeInProps {
    children: React.ReactNode
    direction?: 'up' | 'down' | 'left' | 'right'
    delay?: number
    duration?: number // 애니메이션 지속 시간 추가
    initiallyVisible?: boolean
}

export default function FadeIn({
                                   children,
                                   direction = 'up',
                                   delay = 0,
                                   duration = 800, // 기본값 500ms로 변경
                                   initiallyVisible = false
                               }: FadeInProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [isVisible, setIsVisible] = useState(false)
    const [hasAnimated, setHasAnimated] = useState(false)

    useEffect(() => {
        if (initiallyVisible) {
            setIsVisible(true)
            setHasAnimated(true)
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setIsVisible(true)
                    setHasAnimated(true)
                }
            },
            {
                threshold: 0.2,
                rootMargin: '50px'
            }
        )

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current)
            }
        }
    }, [hasAnimated, initiallyVisible])

    const getTransform = () => {
        const distance = '1rem'
        switch (direction) {
            case 'up': return `translateY(${distance})`
            case 'down': return `translateY(-${distance})`
            case 'left': return `translateX(${distance})`
            case 'right': return `translateX(-${distance})`
            default: return `translateY(${distance})`
        }
    }

    return (
        <div
            ref={ref}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'none' : getTransform(),
                transition: `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
                transitionDelay: `${delay}ms`,
                willChange: 'opacity, transform'
            }}
        >
            {children}
        </div>
    )
}