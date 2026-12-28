"use client";

import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";

export function AddToCart({ slug }: { slug: string }) {
  const [pending, setPending] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  async function add() {
    setPending(true); setError("");
    try {
      const response = await fetch("/api/cart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug }) });
      const data = await response.json() as { message?: string };
      if (!response.ok) throw new Error(data.message || "افزودن به سبد انجام نشد؛ دوباره تلاش کنید.");
      setAdded(true); window.dispatchEvent(new Event("lingano-cart-updated"));
    } catch (err) { setError(err instanceof Error ? err.message : "افزودن به سبد انجام نشد."); }
    finally { setPending(false); }
  }
  return <><button className="btn btn-primary" onClick={add} disabled={pending}>{pending ? <span className="spinner" /> : added ? <Check size={18} /> : <ShoppingBag size={18} />}{added ? "به سبد اضافه شد" : "افزودن به سبد و ثبت‌نام"}</button>{added && <Link href="/cart" className="btn btn-outline" style={{ marginTop: 9 }}>مشاهده سبد خرید</Link>}{error && <p style={{ color: "#bd3333", fontSize: 12 }} role="alert">{error}</p>}</>;
}
