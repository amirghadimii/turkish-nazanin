import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { PlacementTest } from "@/components/placement-test";

export const metadata: Metadata = { title: "آزمون تعیین سطح رایگان ترکی استانبولی", description: "با آزمون آنلاین ترکی با نازنین سطح زبان ترکی استانبولی خود را بسنجید و دوره مناسب را پیدا کنید." };
export default function PlacementPage() { return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">خانه</Link><ChevronLeft size={13} /><span>تعیین سطح</span></div><h1>سطح ترکی استانبولی خود را بشناسید</h1><p>یک آزمون کوتاه و رایگان برای پیدا‌کردن نقطه شروع و مسیر یادگیری مناسب شما.</p></div></section><section className="section section-soft"><div className="container"><PlacementTest /></div></section></main>; }
