import type { Metadata } from "next";
import { FreeSessionLanding } from "@/components/free-session-landing";
export const metadata: Metadata = { title: "جلسه رایگان ترکی استانبولی کسب‌وکار" };
export default function FreeBusinessPage() { return <FreeSessionLanding kind="business" />; }
