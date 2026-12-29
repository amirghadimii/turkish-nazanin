import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { CourseCatalog } from "@/components/course-catalog";
import { ConsultationForm } from "@/components/consultation-form";
import { courses } from "@/lib/data";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "کلاس‌های ترکی استانبولی با نازنین", description: "دوره جامع زبان، تومر، مکالمه، گرامر و واژگان؛ دوره مناسب هدف و سطح خود را پیدا کنید." };

export default function CoursesPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link href="/"><T fa="ترکی با نازنین" tr="Nazanin ile Türkçe" /></Link><ChevronLeft size={13} className="dir-flip" /><span><T fa="دوره‌های آموزشی" tr="Eğitim Kursları" /></span></div>
          <h1><T fa="کلاس‌های ترکی استانبولی با نازنین" tr="Nazanin ile İstanbul Türkçesi Kursları" /></h1>
          <p><T fa="از شروع زبان ترکی استانبولی تا کسب نمره تومر و مکالمه حرفه‌ای؛ دوره‌ای را انتخاب کنید که دقیقاً با هدف و سطح شما هماهنگ است." tr="Başlangıçtan TÖMER hazırlığına ve akıcı konuşmaya kadar hedefinize ve seviyenize en uygun İstanbul Türkçesi kursunu seçin." /></p>
        </div>
      </section>
      <section className="section"><div className="container"><CourseCatalog courses={courses} /></div></section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="consultation-box">
            <div className="consultation-copy">
              <h2><T fa="برای انتخاب دوره مطمئن نیستید؟" tr="Hangi kursu seçeceğinizden emin değil misiniz?" /></h2>
              <p><T fa="مشاوران ترکی با نازنین با بررسی هدف و سطح شما، مناسب‌ترین مسیر یادگیری را پیشنهاد می‌کنند." tr="Hedefinize ve seviyenize göre sizin için en uygun öğrenme planını birlikte belirleyelim." /></p>
              <ConsultationForm dark source="courses-page" />
            </div>
            <div style={{ textAlign: "center" }}>
              <h3 style={{ fontSize: 25, lineHeight: 1.8 }}><T fa="مشاوره تخصصی رایگان" tr="Ücretsiz Eğitim Danışmanlığı" /></h3>
              <p style={{ color: "#ded3f7", fontSize: 13, lineHeight: 2 }}><T fa="یک گفت‌وگوی کوتاه برای انتخابی که نتیجه می‌دهد." tr="Doğru başlangıç için kısa bir değerlendirme." /></p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
