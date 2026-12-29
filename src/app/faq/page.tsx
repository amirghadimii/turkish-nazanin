import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { FaqAccordion } from "@/components/home-interactions";
import { media } from "@/lib/data";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "سوالات متداول", description: "پاسخ سؤالات رایج درباره ثبت‌نام، دسترسی، پشتیبانی و دوره‌های ترکی با نازنین." };
export default function FaqPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link href="/"><T fa="خانه" tr="Ana Sayfa" /></Link><ChevronLeft size={13} className="dir-flip" /><span><T fa="سوالات متداول" tr="Sıkça Sorulan Sorular" /></span></div>
          <h1><T fa="پاسخ به سوالات متداول شما" tr="Merak Ettiklerinizin Yanıtları" /></h1>
          <p><T fa="پاسخ سؤالات رایج درباره شروع یادگیری، ثبت‌نام و استفاده از دوره‌های ترکی با نازنین را اینجا ببینید." tr="Kayıt, ders içerikleri ve Nazanin ile Türkçe eğitimi hakkında en sık sorulan sorular." /></p>
        </div>
      </section>
      <section className="section">
        <div className="container faq-layout">
          <div className="faq-intro">
            <h2><T fa="شاید جواب سؤالتان اینجا باشه!" tr="Aradığınız cevap burada olabilir!" /></h2>
            <p><T fa="اگر پاسخ را پیدا نکردید، از طریق پشتیبانی با ما در ارتباط باشید." tr="Aradığınızı bulamadıysanız destek ekibimizle iletişime geçebilirsiniz." /></p>
            <img src={media.faq} alt="سوالات متداول ترکی با نازنین" loading="lazy" decoding="async" />
            <a className="btn btn-outline" href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer" style={{ marginTop: 18 }}><T fa="گفت‌وگو در دایرکت اینستاگرام" tr="Instagram DM ile İletişim" /></a>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </main>
  );
}
