"use client";

import Link from "next/link";
import { ArrowLeft, Check, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { formatPrice } from "@/lib/data";

type Item = { slug: string; title: string; price: number; quantity: number };

export function CheckoutForm({ items }: { items: Item[] }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<{ orderNumber: string; total: number } | null>(null);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json() as { message?: string; orderNumber?: string; total?: number };
      if (!response.ok) throw new Error(result.message || "ثبت سفارش انجام نشد؛ دوباره تلاش کنید.");
      setOrder({ orderNumber: result.orderNumber!, total: result.total! });
      window.dispatchEvent(new Event("lingano-cart-updated"));
    } catch (err) { setError(err instanceof Error ? err.message : "ثبت سفارش انجام نشد."); }
    finally { setPending(false); }
  }
  if (order) return <div className="order-success"><span><Check size={38} /></span><h1>سفارش شما با موفقیت ثبت شد</h1><p>سفارش در وضعیت «در انتظار پرداخت» ذخیره شد. کد پیگیری را نگه دارید؛ برای هماهنگی پرداخت و فعال‌سازی دوره، پشتیبانی ترکی با نازنین با شما در تماس خواهد بود.</p><div className="order-number">{order.orderNumber}</div><p>مبلغ سفارش: <strong>{formatPrice(order.total)} تومان</strong></p><div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}><Link href="/my-account" className="btn btn-primary">مشاهده در حساب کاربری <ArrowLeft size={16} /></Link><Link href="/courses" className="btn btn-outline">بازگشت به دوره‌ها</Link></div></div>;
  return <div className="cart-layout"><form onSubmit={submit} className="contact-form-box"><h2>اطلاعات ثبت سفارش</h2><p>اطلاعات را دقیق وارد کنید تا سفارش و دسترسی دوره به درستی ثبت شود.</p><div className="form-grid"><div className="field"><label htmlFor="checkout-name">نام و نام خانوادگی *</label><input id="checkout-name" name="name" required minLength={3} autoComplete="name" /></div><div className="field"><label htmlFor="checkout-phone">شماره همراه *</label><input id="checkout-phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" style={{ direction: "ltr", textAlign: "right" }} /></div><div className="field full"><label htmlFor="checkout-email">ایمیل</label><input id="checkout-email" name="email" type="email" autoComplete="email" style={{ direction: "ltr", textAlign: "right" }} /></div><div className="field full"><label htmlFor="checkout-address">توضیحات سفارش</label><textarea id="checkout-address" name="address" placeholder="در صورت نیاز، توضیحات خود را بنویسید (اختیاری)" /></div>{error && <div className="form-status error" role="alert">{error}</div>}<div className="field full"><button className="btn btn-primary" disabled={pending}>{pending ? <span className="spinner" /> : <ShieldCheck size={17} />} ثبت سفارش و دریافت کد پیگیری</button></div></div></form><aside className="cart-summary"><h2>سفارش شما</h2>{items.map((item) => <div className="summary-row" key={item.slug}><span>{item.title}</span><span>{formatPrice(item.price)} تومان</span></div>)}<div className="summary-row total"><span>مبلغ سفارش</span><span>{formatPrice(total)} تومان</span></div><p style={{ color: "var(--muted)", fontSize: 12, lineHeight: 2 }}>با ثبت سفارش، <Link href="/terms-conditions" style={{ color: "var(--primary)", fontWeight: 750 }}>قوانین و مقررات ترکی با نازنین</Link> را می‌پذیرید. سفارش پس از ثبت در پنل کاربری قابل مشاهده است.</p><Link href="/cart" className="text-link" style={{ justifyContent: "center", marginTop: 8 }}>ویرایش سبد خرید</Link></aside></div>;
}
