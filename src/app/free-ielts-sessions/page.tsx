import type { Metadata } from "next";
import { FreeSessionLanding } from "@/components/free-session-landing";
export const metadata: Metadata = { title: "جلسه رایگان تومر" };
export default function FreeIeltsPage() { return <FreeSessionLanding kind="ielts" />; }
