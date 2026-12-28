import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { CourseCatalog } from "@/components/course-catalog";
import { ConsultationForm } from "@/components/consultation-form";
import { courses } from "@/lib/data";

export const metadata: Metadata = { title: "کلاس‌های ترکی استانبولی با نازنین", description: "دوره جامع زبان، تومر، مکالمه، گرامر و واژگان؛ دوره مناسب هدف و سطح خود را پیدا کنید." };

export default function CoursesPage() {
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">آکادمی زبان ترکی با نازنین</Link><ChevronLeft size={13} /><span>دوره‌های آموزشی</span></div><h1>کلاس‌های ترکی استانبولی با نازنین</h1><p>از شروع زبان ترکی استانبولی تا کسب نمره تومر و مکالمه حرفه‌ای؛ دوره‌ای را انتخاب کنید که دقیقاً با هدف و سطح شما هماهنگ است.</p></div></section><section className="section"><div className="container"><CourseCatalog courses={courses} /></div></section><section className="section" style={{ paddingTop: 0 }}><div className="container"><div className="consultation-box"><div className="consultation-copy"><h2>برای انتخاب دوره مطمئن نیستید؟</h2><p>مشاوران ترکی با نازنین با بررسی هدف و سطح شما، مناسب‌ترین مسیر یادگیری را پیشنهاد می‌کنند.</p><ConsultationForm dark source="courses-page" /></div><div style={{ textAlign: "center" }}><h3 style={{ fontSize: 25, lineHeight: 1.8 }}>مشاوره تخصصی رایگان</h3><p style={{ color: "#ded3f7", fontSize: 13, lineHeight: 2 }}>یک گفت‌وگوی کوتاه برای انتخابی که نتیجه می‌دهد.</p></div></div></div></section></main>;
}
