import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BlogExplorer } from "@/components/blog-explorer";
import { posts } from "@/lib/data";

export const metadata: Metadata = { title: "آموزش‌های ریلز ترکی استانبولی", description: "مقالات آموزش گرامر، لغات، مکالمه، منابع و راهنمای آزمون‌های بین‌المللی زبان ترکی استانبولی." };
export default function BlogPage() { return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">ترکی با نازنین</Link><ChevronLeft size={13} /><span>بلاگ زبان ترکی استانبولی</span></div><h1>آموزش‌های ریلز نازنین؛ ترکی استانبولی کاربردی</h1><p>هر چیزی که برای یادگیری بهتر لازم دارید؛ از گرامر و لغت تا مکالمه، منابع و آمادگی برای آزمون‌های بین‌المللی.</p></div></section><section className="section"><div className="container"><BlogExplorer posts={posts} /></div></section></main>; }
