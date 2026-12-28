import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ChevronLeft } from "lucide-react";
import { readCart } from "@/lib/commerce";
import { CartManager } from "@/components/cart-manager";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "سبد خرید" };

export default async function CartPage() {
  const store = await cookies();
  const items = await readCart(store.get("lingano_cart")?.value);
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">خانه</Link><ChevronLeft size={13} /><span>سبد خرید</span></div><h1>سبد خرید شما</h1><p>دوره‌های انتخابی را بررسی کنید و برای ثبت سفارش ادامه دهید.</p></div></section><section className="section"><div className="container"><CartManager initialItems={items} /></div></section></main>;
}
