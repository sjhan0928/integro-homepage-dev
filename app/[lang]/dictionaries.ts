import 'server-only'

const dictionaries = {
    en: () => import('./dictionaries/en/common.json').then((module) => module.default),
    ko: () => import('./dictionaries/ko/common.json').then((module) => module.default),
}

export const getDictionary = async (locale: 'en' | 'ko') =>
    dictionaries[locale]()