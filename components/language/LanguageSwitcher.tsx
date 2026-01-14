'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'

export default function LanguageSwitcher() {
    const router = useRouter()
    const pathname = usePathname()
    const currentLocale = pathname.split('/')[1]

    const switchLanguage = (locale: string) => {
        const restPath = pathname.split('/').slice(2).join('/')
        const newPath = `/${locale}${restPath ? '/' + restPath : ''}`
        router.push(newPath)
    }

    return (
        <div className="inline-block">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="w-9 px-0">
                        <Globe className="h-5 w-5" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                    align="center"
                    sideOffset={5}
                    className="w-20 overflow-hidden"
                >
                    <div className="flex flex-col">
                        <DropdownMenuItem
                            onClick={() => switchLanguage('ko')}
                            className={`${currentLocale === 'ko' ? 'bg-muted' : ''} font-medium justify-center`}
                        >
                            KOR
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={() => switchLanguage('en')}
                            className={`${currentLocale === 'en' ? 'bg-muted' : ''} font-medium justify-center`}
                        >
                            ENG
                        </DropdownMenuItem>
                    </div>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}