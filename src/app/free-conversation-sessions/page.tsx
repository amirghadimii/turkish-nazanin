import type { Metadata } from "next";
import { FreeSessionLanding } from "@/components/free-session-landing";
export const metadata: Metadata = { title: "جلسه رایگان مکالمه زبان ترکی استانبولی" };
export default function FreeConversationPage() { return <FreeSessionLanding kind="conversation" />; }
