import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ChevronLeft, ShoppingBag } from "lucide-react";
import { CheckoutForm } from "@/components/checkout-form";
import { readCart } from "@/lib/commerce";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "ثبت سفارش" };

export default async function CheckoutPage() {
  const items = await readCart((await cookies()).get("lingano_cart")?.value);
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">خانه</Link><ChevronLeft size={13} /><Link href="/cart">سبد خرید</Link><ChevronLeft size={13} /><span>ثبت سفارش</span></div><h1>تکمیل اطلاعات و ثبت سفارش</h1><p>یک قدم تا شروع مسیر یادگیری زبان ترکی استانبولی فاصله دارید.</p></div></section><section className="section"><div className="container">{items.length ? <CheckoutForm items={items.map(({ slug, title, price, quantity }) => ({ slug, title, price, quantity }))} /> : <div className="empty-state"><ShoppingBag size={45} /><h3>برای ثبت سفارش، سبد خرید خالی است</h3><Link className="btn btn-primary" href="/courses">انتخاب دوره</Link></div>}</div></section></main>;
}
