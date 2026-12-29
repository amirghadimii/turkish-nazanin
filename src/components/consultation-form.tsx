"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";

type Props = { source?: string; dark?: boolean; footer?: boolean; showMessage?: boolean; title?: string };

export function ConsultationForm({ source = "website", dark = false, footer = false, showMessage = false }: Props) {
  const pathname = usePathname();
  const { isTr } = useLang();
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const DirArrow = isTr ? ArrowRight : ArrowLeft;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/consultations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source }) });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || (isTr ? "Talebiniz gönderilemedi." : "ارسال درخواست انجام نشد."));
      form.reset();
      setStatus({ type: "success", text: isTr ? "Talebiniz alındı, en kısa sürede size ulaşacağız." : (result.message || "درخواست شما ثبت شد.") });
    } catch (error) {
      setStatus({ type: "error", text: error instanceof Error ? error.message : (isTr ? "Bir hata oluştu; lütfen tekrar deneyin." : "خطایی رخ داد؛ دوباره تلاش کنید.") });
    } finally {
      setPending(false);
    }
  }

  if (footer && (pathname === "/cart" || pathname === "/checkout")) return null;
  if (footer) return (
    <form onSubmit={submit} className="footer-lead-form">
      <div className="footer-lead-fields">
        <input name="name" required minLength={3} placeholder={isTr ? "Ad Soyad" : "نام و نام خانوادگی"} aria-label={isTr ? "Ad Soyad" : "نام و نام خانوادگی"} />
        <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder={isTr ? "Telefon numarası" : "شماره تماس"} aria-label={isTr ? "Telefon numarası" : "شماره تماس"} />
        <input name="email" type="email" placeholder={isTr ? "E-posta (isteğe bağlı)" : "ایمیل (اختیاری)"} aria-label={isTr ? "E-posta" : "ایمیل"} />
      </div>
      <button className="btn btn-primary" disabled={pending}>{pending ? <span className="spinner" /> : <Send size={15} />} {isTr ? "Arama Talep Et" : "درخواست تماس"}</button>
      {status && <p className={`footer-form-status ${status.type}`} role={status.type === "error" ? "alert" : "status"}>{status.type === "success" && <CheckCircle2 size={14} />} {status.text}</p>}
    </form>
  );

  return (
    <form onSubmit={submit} className="form-grid">
      <div className="field"><label htmlFor={`name-${source}`}>{isTr ? "Ad Soyad *" : "نام و نام خانوادگی *"}</label><input id={`name-${source}`} name="name" required minLength={3} autoComplete="name" placeholder={isTr ? "Adınızı yazın" : "نام خود را وارد کنید"} /></div>
      <div className="field"><label htmlFor={`phone-${source}`}>{isTr ? "Telefon Numarası *" : "شماره همراه *"}</label><input id={`phone-${source}`} name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder={isTr ? "+90 5xx xxx xx xx" : "۰۹۱۲۳۴۵۶۷۸۹"} style={{ direction: "ltr", textAlign: isTr ? "left" : "right" }} /></div>
      <div className="field"><label htmlFor={`email-${source}`}>{isTr ? "E-posta" : "ایمیل"}</label><input id={`email-${source}`} name="email" type="email" autoComplete="email" placeholder="example@email.com" style={{ direction: "ltr", textAlign: isTr ? "left" : "right" }} /></div>
      <div className="field"><label htmlFor={`topic-${source}`}>{isTr ? "Danışmanlık Konusu" : "موضوع مشاوره"}</label><select id={`topic-${source}`} name="topic" defaultValue={isTr ? "Kurs Seçimi" : "انتخاب دوره"}>
        <option>{isTr ? "Kurs Seçimi" : "انتخاب دوره"}</option>
        <option>{isTr ? "10 Ders Online Konuşma" : "مکالمه ۱۰ جلسه‌ای آنلاین"}</option>
        <option>{isTr ? "İstanbul Yüz Yüze Sınıf" : "کلاس حضوری استانبول"}</option>
        <option>{isTr ? "İş Türkçesi" : "ترکی بیزینسی"}</option>
        <option>{isTr ? "Eğitim Paketleri" : "پکیج‌های آموزشی"}</option>
        <option>{isTr ? "Destek" : "پشتیبانی"}</option>
      </select></div>
      {showMessage && <div className="field full"><label htmlFor={`message-${source}`}>{isTr ? "Mesajınız" : "پیام شما"}</label><textarea id={`message-${source}`} name="message" placeholder={isTr ? "Sorunuzu veya detayları yazın..." : "سؤال یا توضیحات خود را بنویسید..."} /></div>}
      {status && <div className={`form-status ${status.type}`} role="status">{status.text}</div>}
      <div className="field full"><button className={`btn ${dark ? "btn-light" : "btn-primary"} form-submit`} disabled={pending}>{pending ? <span className="spinner" /> : <>{isTr ? "Danışmanlık Talebi Gönder" : "ثبت درخواست مشاوره"} <DirArrow size={17} /></>}</button></div>
    </form>
  );
}
