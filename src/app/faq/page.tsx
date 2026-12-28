import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { FaqAccordion } from "@/components/home-interactions";
import { faqs, media } from "@/lib/data";

export const metadata: Metadata = { title: "سوالات متداول", description: "پاسخ سؤالات رایج درباره ثبت‌نام، دسترسی، پشتیبانی و دوره‌های ترکی با نازنین." };
export default function FaqPage() { return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">خانه</Link><ChevronLeft size={13} /><span>سوالات متداول</span></div><h1>پاسخ به سوالات متداول شما</h1><p>پاسخ سؤالات رایج درباره شروع یادگیری، ثبت‌نام و استفاده از دوره‌های ترکی با نازنین را اینجا ببینید.</p></div></section><section className="section"><div className="container faq-layout"><div className="faq-intro"><h2>شاید جواب سؤالتان اینجا باشه!</h2><p>اگر پاسخ را پیدا نکردید، از طریق پشتیبانی با ما در ارتباط باشید.</p><img src={media.faq} alt="سوالات متداول ترکی با نازنین" loading="lazy" decoding="async" /><a className="btn btn-outline" href="https://t.me/lingano_support_2" target="_blank" rel="noreferrer">گفت‌وگو با پشتیبانی</a></div><FaqAccordion items={faqs} /></div></section></main>; }
