import { Dialog } from '@headlessui/react'

type LocationModalProps = {
    isOpen: boolean
    onClose: () => void
    idx: number
    dict: any
}

export default function LocationModal({ isOpen, onClose, idx, dict}: LocationModalProps) {
    if (!isOpen) return null

    let address = ''
    let src = ''

    if(idx === 0) {
        address = dict.address_headquarters
        src = dict.contact_src1
    } else if (idx === 1) {
        address = dict.address_seoul
        src = dict.contact_src2
    } else if (idx === 2) {
        address = dict.address_vietnam
        src = dict.contact_src3
    }

    return (
        <>
            {/* 모달 */}
            <Dialog open={isOpen} onClose={onClose} className="relative z-50">
                {/* 배경 */}
                <div className="fixed inset-0 bg-black/50" aria-hidden="true" />

                {/* 내용 */}
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <Dialog.Panel
                        className="w-full max-w-3xl bg-white rounded-lg p-6 shadow-lg max-h-[80vh] overflow-y-auto">
                        <Dialog.Title className="text-xl text-black font-bold mb-4">{dict.contact_location_title}</Dialog.Title>

                        <p className="mb-2 text-gray-700">{dict.contact_location_address} : {address}</p>

                        <iframe
                            src={src}
                            width="100%"
                            height="400"
                            style={{border: 0}}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />

                        <div className="mt-6 text-right">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 text-sm bg-cyan-600 text-white rounded hover:bg-cyan-700 transition">
                                {dict.close}
                            </button>
                        </div>
                    </Dialog.Panel>
                </div>
            </Dialog>
        </>
    )
}
