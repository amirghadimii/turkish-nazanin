"use client";

import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { usePathname } from "next/navigation";

type Props = { source?: string; dark?: boolean; footer?: boolean; showMessage?: boolean; title?: string };

export function ConsultationForm({ source = "website", dark = false, footer = false, showMessage = false }: Props) {
  const pathname = usePathname();
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/consultations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source }) });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "ارسال درخواست انجام نشد.");
      form.reset();
      setStatus({ type: "success", text: result.message || "درخواست شما ثبت شد." });
    } catch (error) {
      setStatus({ type: "error", text: error instanceof Error ? error.message : "خطایی رخ داد؛ دوباره تلاش کنید." });
    } finally {
      setPending(false);
    }
  }

  if (footer && (pathname === "/cart" || pathname === "/checkout")) return null;
  if (footer) return (
    <form onSubmit={submit} className="footer-lead-form">
      <div className="footer-lead-fields">
        <input name="name" required minLength={3} placeholder="نام و نام خانوادگی" aria-label="نام و نام خانوادگی" />
        <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="شماره تماس" aria-label="شماره تماس" />
        <input name="email" type="email" placeholder="ایمیل (اختیاری)" aria-label="ایمیل" />
      </div>
      <button className="btn btn-primary" disabled={pending}>{pending ? <span className="spinner" /> : <Send size={15} />} درخواست تماس</button>
      {status && <p className={`footer-form-status ${status.type}`} role={status.type === "error" ? "alert" : "status"}>{status.type === "success" && <CheckCircle2 size={14} />} {status.text}</p>}
    </form>
  );

  return (
    <form onSubmit={submit} className="form-grid">
      <div className="field"><label htmlFor={`name-${source}`}>نام و نام خانوادگی *</label><input id={`name-${source}`} name="name" required minLength={3} autoComplete="name" placeholder="نام خود را وارد کنید" /></div>
      <div className="field"><label htmlFor={`phone-${source}`}>شماره همراه *</label><input id={`phone-${source}`} name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" style={{ direction: "ltr", textAlign: "right" }} /></div>
      <div className="field"><label htmlFor={`email-${source}`}>ایمیل</label><input id={`email-${source}`} name="email" type="email" autoComplete="email" placeholder="example@email.com" style={{ direction: "ltr", textAlign: "right" }} /></div>
      <div className="field"><label htmlFor={`topic-${source}`}>موضوع مشاوره</label><select id={`topic-${source}`} name="topic" defaultValue="انتخاب دوره"><option>انتخاب دوره</option><option>مکالمه ۱۰ جلسه‌ای آنلاین</option><option>کلاس حضوری استانبول</option><option>ترکی بیزینسی</option><option>پکیج‌های آموزشی</option><option>پشتیبانی</option></select></div>
      {showMessage && <div className="field full"><label htmlFor={`message-${source}`}>پیام شما</label><textarea id={`message-${source}`} name="message" placeholder="سؤال یا توضیحات خود را بنویسید..." /></div>}
      {status && <div className={`form-status ${status.type}`} role="status">{status.text}</div>}
      <div className="field full"><button className={`btn ${dark ? "btn-light" : "btn-primary"} form-submit`} disabled={pending}>{pending ? <span className="spinner" /> : <>ثبت درخواست مشاوره <ArrowLeft size={17} /></>}</button></div>
    </form>
  );
}
