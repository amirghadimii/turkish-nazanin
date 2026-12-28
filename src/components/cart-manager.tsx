"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import { formatPrice } from "@/lib/data";
import type { CartLine } from "@/lib/commerce";

export function CartManager({ initialItems }: { initialItems: CartLine[] }) {
  const [items, setItems] = useState(initialItems);
  const [removing, setRemoving] = useState("");
  const [error, setError] = useState("");
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const oldTotal = items.reduce((sum, item) => sum + item.oldPrice * item.quantity, 0);
  async function remove(slug: string) {
    setRemoving(slug); setError("");
    try {
      const response = await fetch(`/api/cart?slug=${encodeURIComponent(slug)}`, { method: "DELETE" });
      if (!response.ok) throw new Error("حذف از سبد انجام نشد؛ دوباره تلاش کنید.");
      setItems((current) => current.filter((item) => item.slug !== slug));
      window.dispatchEvent(new Event("lingano-cart-updated"));
    } catch (err) { setError(err instanceof Error ? err.message : "حذف از سبد انجام نشد؛ دوباره تلاش کنید."); }
    finally { setRemoving(""); }
  }
  if (!items.length) return <div className="empty-state"><ShoppingBag size={48} /><h3>سبد خرید شما خالی است</h3><p>از میان دوره‌های آموزشی، مسیر یادگیری متناسب با هدفتان را انتخاب کنید.</p><Link className="btn btn-primary" href="/courses">مشاهده دوره‌ها <ArrowLeft size={16} /></Link></div>;
  return <>{error && <div className="form-status error" role="alert" style={{ marginBottom: 16 }}>{error}</div>}<div className="cart-layout"><div className="cart-list">{items.map((item) => <article className="cart-item" key={item.slug}><Link href={`/courses/${item.slug}`}><img src={item.image} alt={item.title} loading="lazy" decoding="async" /></Link><div><Link href={`/courses/${item.slug}`}><h3>{item.title}</h3></Link><p>{item.level} • {item.sessions.toLocaleString("fa-IR")} جلسه • دسترسی همیشگی</p></div><div className="cart-item-actions"><strong>{formatPrice(item.price)} <small>تومان</small></strong><button className="remove-btn" disabled={removing === item.slug} onClick={() => remove(item.slug)}>{removing === item.slug ? <span className="spinner" /> : <Trash2 size={13} />} حذف</button></div></article>)}</div><aside className="cart-summary"><h2>خلاصه سفارش</h2><div className="summary-row"><span>قیمت دوره‌ها</span><span>{formatPrice(oldTotal)} تومان</span></div><div className="summary-row" style={{ color: "var(--green-text)" }}><span>سود شما از خرید</span><span>{formatPrice(oldTotal - total)} تومان</span></div><div className="summary-row total"><span>مبلغ قابل پرداخت</span><span>{formatPrice(total)} تومان</span></div><Link href="/checkout" className="btn btn-primary">ادامه و ثبت سفارش <ArrowLeft size={16} /></Link><Link href="/courses" className="text-link" style={{ justifyContent: "center", marginTop: 17 }}>افزودن دوره دیگر</Link></aside></div></>;
}
