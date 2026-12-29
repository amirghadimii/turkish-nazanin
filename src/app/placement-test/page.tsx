import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { PlacementTest } from "@/components/placement-test";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "آزمون تعیین سطح رایگان ترکی استانبولی", description: "با آزمون آنلاین ترکی با نازنین سطح زبان ترکی استانبولی خود را بسنجید و دوره مناسب را پیدا کنید." };
export default function PlacementPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link href="/"><T fa="خانه" tr="Ana Sayfa" /></Link><ChevronLeft size={13} className="dir-flip" /><span><T fa="تعیین سطح" tr="Seviye Testi" /></span></div>
          <h1><T fa="سطح ترکی استانبولی خود را بشناسید" tr="İstanbul Türkçesi Seviyenizi Öğrenin" /></h1>
          <p><T fa="یک آزمون کوتاه و رایگان برای پیدا‌کردن نقطه شروع و مسیر یادگیری مناسب شما." tr="Başlangıç noktanızı ve size uygun kursu belirlemek için kısa ve ücretsiz seviye testi." /></p>
        </div>
      </section>
      <section className="section section-soft"><div className="container"><PlacementTest /></div></section>
    </main>
  );
}
