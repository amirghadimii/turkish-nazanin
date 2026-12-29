import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq, inArray } from "drizzle-orm";
import { BookOpen, ChevronLeft, Clock3, PackageCheck, ShoppingBag, UserRound } from "lucide-react";
import { db } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { formatPrice } from "@/lib/data";
import { AuthForm, LogoutButton } from "@/components/auth-form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "حساب کاربری" };

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user || !db) return <main><section className="section section-soft" style={{ minHeight: "70vh" }}><div className="container"><AuthForm /></div></section></main>;
  const userOrders = await db.select().from(orders).where(eq(orders.phone, user.phone)).orderBy(desc(orders.createdAt));
  const itemRows = userOrders.length ? await db.select().from(orderItems).where(inArray(orderItems.orderId, userOrders.map((order) => order.id))) : [];
  const courseCount = itemRows.reduce((sum, item) => sum + item.quantity, 0);
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">خانه</Link><ChevronLeft size={13} /><span>حساب کاربری</span></div><h1>سلام {user.name}، خوش آمدید!</h1><p>سفارش‌ها و مسیر یادگیری خود را از این بخش دنبال کنید.</p></div></section><section className="section"><div className="container account-grid"><aside className="account-sidebar"><div className="account-avatar"><UserRound size={28} /></div><div><h3>{user.name}</h3><p>{user.phone}</p></div><nav className="account-nav"><Link href="/my-account"><ShoppingBag size={16} />سفارش‌های من</Link><Link href="/courses"><BookOpen size={16} />انتخاب دوره جدید</Link><LogoutButton /></nav></aside><div><div className="dashboard-cards"><div className="dashboard-card"><PackageCheck /><strong>{userOrders.length.toLocaleString("fa-IR")}</strong><span>کل سفارش‌ها</span></div><div className="dashboard-card"><BookOpen /><strong>{courseCount.toLocaleString("fa-IR")}</strong><span>دوره در سفارش‌ها</span></div><div className="dashboard-card"><Clock3 /><strong>{userOrders.filter((o) => o.status === "pending_payment").length.toLocaleString("fa-IR")}</strong><span>در انتظار پرداخت</span></div></div><div className="panel"><h2>سفارش‌های من</h2>{userOrders.length ? <div className="cart-list">{userOrders.map((order) => <article key={order.id} style={{ border: "1px solid var(--line)", borderRadius: 15, padding: 18 }}><div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}><strong style={{ direction: "ltr", fontSize: 12 }}>{order.orderNumber}</strong><span className="course-badge" style={{ position: "static" }}>{order.status === "pending_payment" ? "در انتظار پرداخت" : order.status}</span></div><div style={{ margin: "13px 0", color: "var(--muted)", fontSize: 11, lineHeight: 2 }}>{itemRows.filter((item) => item.orderId === order.id).map((item) => <div key={item.id}>• {item.title}</div>)}</div><div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}><span className="muted">{new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(order.createdAt)}</span><strong>{formatPrice(order.total)} تومان</strong></div></article>)}</div> : <div className="empty-state"><ShoppingBag size={38} /><h3>هنوز سفارشی ثبت نکرده‌اید</h3><p>دوره مناسب خود را پیدا کنید و مسیر یادگیری را شروع کنید.</p><Link href="/courses" className="btn btn-primary">مشاهده دوره‌ها</Link></div>}</div></div></div></section></main>;
}
