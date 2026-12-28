import type { Metadata } from "next";
import { FreeSessionLanding } from "@/components/free-session-landing";
export const metadata: Metadata = { title: "جلسه رایگان آموزش زبان ترکی استانبولی" };
export default function FreeSessionsPage() { return <FreeSessionLanding kind="general" />; }
