import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BlogExplorer } from "@/components/blog-explorer";
import { posts } from "@/lib/data";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "آموزش‌های ریلز ترکی استانبولی", description: "مقالات آموزش گرامر، لغات، مکالمه، منابع و راهنمای آزمون‌های بین‌المللی زبان ترکی استانبولی." };
export default function BlogPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link href="/"><T fa="ترکی با نازنین" tr="Nazanin ile Türkçe" /></Link><ChevronLeft size={13} className="dir-flip" /><span><T fa="بلاگ زبان ترکی استانبولی" tr="Reels Dersleri & Blog" /></span></div>
          <h1><T fa="آموزش‌های ریلز نازنین؛ ترکی استانبولی کاربردی" tr="Nazanin Reels Dersleri — Günlük İstanbul Türkçesi" /></h1>
          <p><T fa="هر چیزی که برای یادگیری بهتر لازم دارید؛ از گرامر و لغت تا مکالمه، منابع و آمادگی برای آزمون‌های بین‌المللی." tr="Gramerden kelimeye, günlük konuşmalardan deyimlere kadar pratik Türkçe öğrenmek için her şey." /></p>
        </div>
      </section>
      <section className="section"><div className="container"><BlogExplorer posts={posts} /></div></section>
    </main>
  );
}
