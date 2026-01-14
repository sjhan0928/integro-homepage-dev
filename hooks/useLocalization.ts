// hooks/useLocalization.ts
import { useCallback } from 'react'
import { LocalizedString, LocalizedArray } from '@/types/portfolio'

export function useLocalization(lang: 'ko' | 'en') {
    const t = useCallback((value: LocalizedString | LocalizedArray) => {
        if (!value) return ''
        if (typeof value === 'string' || Array.isArray(value)) return value
        return value[lang]
    }, [lang])

    return { t }
}