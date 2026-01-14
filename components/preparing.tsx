// components/preparing-overlay.tsx
import React from 'react';
import Image from 'next/image';

type PreparingOverlayProps = {
    lang: string;
};

export function PreparingOverlay({ lang }: PreparingOverlayProps) {
    const messages = {
        ko: {
            title: '준비중입니다',
            subtitle: '웹사이트가 곧 오픈됩니다.',
            description: '더 나은 서비스로 찾아뵙겠습니다.',
        },
        en: {
            title: 'Coming Soon',
            subtitle: 'Our website is under construction',
            description: 'We are working on something awesome!',
        }
    };

    const text = messages[lang as keyof typeof messages] || messages.ko;

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/10 backdrop-blur-md">
            <div className="mb-4">
                <Image
                    src="/images/logo.png"
                    alt="INTEGRO"
                    width={700}
                    height={700}
                    priority
                />
            </div>
            <h1 className="text-4xl font-bold mb-6">{text.title}</h1>
            <h2 className="text-xl mb-4">{text.subtitle}</h2>
            <p className="text-xl max-w-md">{text.description}</p>
        </div>
    );
}