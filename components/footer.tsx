"use client"

import React, {useEffect} from "react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import LocationModal from "@/components/modal/LocationModal";
import { PrivacyPolicyModal } from "@/components/modal/privacy-policy-modal"
import {useTheme} from "next-themes";
import FadeIn from "./fade-in"

type Props = {
  dict: Record<string, any>
}

export function Footer({ dict }: Props) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [consentChecked, setConsentChecked] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isPrivacyPolicyOpen, setIsPrivacyPolicyOpen] = useState(false)
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // 이메일 유효성 검사 함수 추가
  const isValidEmail = (email: string) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
  };

  // handleSubmit 함수 제거하고 대신 버튼에 onClick 핸들러 추가
  const validateForm = () => {
    if (!consentChecked) {
      toast({
        title: dict.form_consent_title,
        description: dict.form_consent_desc,
        variant: "destructive",
      })
      return false
    }

    // 기본 필드 유효성 검사
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: dict.form_validation_title,
        description: dict.form_validation_desc,
        variant: "destructive",
      })
      return false
    }

    // 이메일 형식 유효성 검사
    if (!isValidEmail(formData.email)) {
      toast({
        title: dict.form_validation_email_title,
        description: dict.form_validation_email_desc,
        variant: "destructive",
      })
      return false
    }

    setIsSubmitting(true)
    return true
  }

  const locationList = [
    {
      title: dict.location_headquarters,
      address: dict.address_headquarters,
    },
    {
      title: dict.location_seoul,
      address: dict.address_seoul,
    },
    {
      title: dict.location_vietnam,
      address: dict.address_vietnam,
    },
  ]

  const isLightTheme = mounted && theme === "light"

  return (
      <footer id="contact" className="bg-muted/50 pt-20 pb-10">
        <div className="container px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
            <div>
              {/*<Image src="/images/logo.png" alt="Integro" width={220} height={60} className="h-16 w-auto mb-6" />*/}

              <FadeIn>
                <Link href="/">
                  {isLightTheme ? (
                      <Image
                          src="/images/logo-dark.png"
                          alt="Integro"
                          width={200}
                          height={70}
                          className="h-16 w-auto mb-6"
                      />
                  ) : (
                      // 기본 이미지 (SSR 중에 표시됨)
                      <Image
                          src="/images/logo.png"
                          alt="Integro"
                          width={200}
                          height={70}
                          className="h-16 w-auto mb-6"
                      />
                  )}
                </Link>
              </FadeIn>

              <FadeIn>
                <p className="text-muted-foreground mb-8 max-w-md">
                  {dict.contact_us}
                </p>
              </FadeIn>

              <FadeIn>
                <ul className="space-y-4">
                  {locationList.map((loc, idx) => (
                      <li
                          key={idx}
                          className="flex items-start cursor-pointer rounded-md transition hover:bg-white/5 group"
                          onClick={() => setSelectedLocation(idx)}
                      >
                        <div className="bg-gold/5 p-1.5 rounded-full mr-2">
                          <MapPin className="h-5 w-5 text-primary mr-1" />
                        </div>
                        <div className="">
                          <h4 className="font-medium text-base mb-1  group-hover:text-gold transition">
                            {loc.title}
                          </h4>
                          <p className="text-gray-500 text-sm whitespace-pre-line">
                            {loc.address}
                          </p>
                        </div>
                      </li>
                  ))}
                  <li className="flex items-center">
                    <div className="bg-gold/5 p-1.5 rounded-full mr-2">
                      <Mail className="h-5 w-5 text-primary mr-1" />
                    </div>
                    <span>integro@integro.work</span>
                  </li>

                  {selectedLocation !== null && (
                      <LocationModal
                          isOpen={true}
                          onClose={() => setSelectedLocation(null)}
                          idx={selectedLocation}
                          dict={dict}
                      />
                  )}
                </ul>
              </FadeIn>
            </div>
            <div>
              <FadeIn>
                <h3 className="text-2xl font-bold mb-6">{dict.contact_form_title}</h3>
              </FadeIn>
              <FadeIn>
                <form
                    id="contactForm"
                    action="https://formsubmit.co/integro@integro.work"
                    method="POST"
                    className="space-y-4"
                >
                  <input type="hidden" name="_subject" value="INTEGRO 문의 접수" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_autoresponse" value="문의해 주셔서 감사합니다. 빠른 시일 내에 답변 드리겠습니다." />

                  <div>
                    <Input
                        name="name"
                        placeholder={dict.name_placeholder}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-background"
                    />
                  </div>
                  <div>
                    <Input
                        name="email"
                        type="email"
                        placeholder={dict.email_placeholder}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-background"
                    />
                  </div>
                  <div>
                    <Textarea
                        name="message"
                        placeholder={dict.message_placeholder}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="min-h-[100px] bg-background"
                    />
                  </div>

                  {/* 개인정보 동의 체크박스 */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                        id="consent"
                        name="consent"
                        checked={consentChecked}
                        onCheckedChange={(checked) => setConsentChecked(checked as boolean)}
                    />
                    <label htmlFor="consent" className="text-sm mb-1">
                      {dict.privacy_consent}
                    </label>
                  </div>

                  {/* 동의 내용 */}
                  <span className="space-x-2">
                    <label
                        htmlFor="consent"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-80"
                    >
                      <div className="text-sm text-muted-foreground">
                        {dict.privacy_consent1}
                      </div>
                      <Link
                          href="#"
                          className="text-primary hover:underline"
                          onClick={(e) => {
                            e.preventDefault()
                            setIsPrivacyPolicyOpen(true)
                          }}
                      >
                        {dict.privacy_consent2}
                      </Link>
                      <div className="text-sm text-muted-foreground inline-block">
                        {dict.privacy_consent3}
                      </div>
                    </label>
                  </span>

                  {/* 제출 버튼 */}
                  <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                      onClick={(e) => {
                        e.preventDefault();

                        if (!validateForm()) {
                          return;
                        }

                        // FormData 객체 생성
                        const form = document.getElementById("contactForm") as HTMLFormElement;
                        const formDataToSend = new FormData(form);

                        // fetch API를 사용한 비동기 전송
                        fetch("https://formsubmit.co/ajax/integro@integro.work", {
                          method: "POST",
                          body: formDataToSend
                        })
                        .then(response => response.json())
                        .then(data => {
                          if (data.success) {
                            // 알림 표시
                            toast({
                              title: dict.message_success || "메시지가 전송되었습니다",
                              description: dict.message_success_desc || "빠른 시일 내에 답변드리겠습니다.",
                            });

                            // 폼 초기화
                            setFormData({ name: "", email: "", message: "" });
                            setConsentChecked(false);
                          }
                        })
                        .catch(error => {
                          console.error("전송 오류:", error);
                          toast({
                            title: "전송 실패",
                            description: "메시지 전송 중 오류가 발생했습니다.",
                            variant: "destructive",
                          });
                        })
                        .finally(() => {
                          setIsSubmitting(false);
                        });
                      }}
                  >
                    {dict.send_message}
                  </Button>
                </form>
              </FadeIn>
            </div>
          </div>
          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <FadeIn>
                <p className="text-sm text-muted-foreground">
                  &copy; 2025 Integro Co., Ltd. All rights reserved.
                </p>
              </FadeIn>
              <FadeIn>
                <div className="flex space-x-6 mt-4 md:mt-0">
                  <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {dict.ceo_greeting}
                  </Link>
                  <Link
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      onClick={(e) => {
                        e.preventDefault()
                        setIsPrivacyPolicyOpen(true)
                      }}
                  >
                    {dict.privacy_consent2}
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
        <PrivacyPolicyModal isOpen={isPrivacyPolicyOpen} onClose={() => setIsPrivacyPolicyOpen(false)} />
      </footer>
  )
}