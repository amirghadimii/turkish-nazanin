"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { LogOut, UserRound } from "lucide-react";
import { media } from "@/lib/data";

export function AuthForm() {
  const router = useRouter(); const [pending, setPending] = useState(false); const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError("");
    try { const response = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))) }); const data = await response.json() as { message?: string }; if (!response.ok) throw new Error(data.message); router.refresh(); }
    catch (err) { setError(err instanceof Error ? err.message : "ورود انجام نشد."); } finally { setPending(false); }
  }
  return <div className="auth-box"><img src={media.logo} alt="ترکی با نازنین" loading="lazy" decoding="async" /><h1>ورود | عضویت در ترکی با نازنین</h1><p>برای مشاهده سفارش‌ها و دوره‌های خود، اطلاعات حساب را وارد کنید.</p><form onSubmit={submit}><div className="field"><label htmlFor="auth-name">نام و نام خانوادگی</label><input id="auth-name" name="name" required minLength={3} autoComplete="name" /></div><div className="field"><label htmlFor="auth-phone">شماره همراه</label><input id="auth-phone" name="phone" required inputMode="tel" autoComplete="tel" placeholder="09123456789" style={{ direction: "ltr", textAlign: "right" }} /></div><div className="field"><label htmlFor="auth-email">ایمیل (اختیاری)</label><input id="auth-email" name="email" type="email" autoComplete="email" style={{ direction: "ltr", textAlign: "right" }} /></div>{error && <div className="form-status error">{error}</div>}<button className="btn btn-primary" disabled={pending}>{pending ? <span className="spinner" /> : <UserRound size={17} />} ورود به حساب</button></form></div>;
}

export function LogoutButton() {
  const router = useRouter(); const [pending, setPending] = useState(false);
  return <button onClick={async () => { setPending(true); await fetch("/api/auth", { method: "DELETE" }); router.refresh(); }} disabled={pending}>{pending ? <span className="spinner" /> : <LogOut size={16} />} خروج از حساب</button>;
}
