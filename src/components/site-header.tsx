"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, ChevronLeft, Menu, ShoppingBag, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { courses, media } from "@/lib/data";

const nav = [
  { label: "خانه", href: "/" },
  { label: "دوره‌های ترکی", href: "/courses", submenu: true },
  { label: "تعیین سطح", href: "/placement-test" },
  { label: "آموزش‌های ریلز", href: "/blog" },
  { label: "ترکی بیزینسی", href: "/lingano-business" },
  { label: "درباره نازنین", href: "/about-us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [menuReady, setMenuReady] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 130, damping: 24, mass: .25 });

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) { setPrevPathname(pathname); setOpen(false); }

  useEffect(() => {
    const loadCart = () => fetch("/api/cart").then((r) => r.ok ? r.json() : { items: [] }).then((data: { items?: unknown[] }) => setCartCount(data.items?.length ?? 0)).catch(() => undefined);
    const idle = window.requestIdleCallback ? window.requestIdleCallback(loadCart, { timeout: 1500 }) : window.setTimeout(loadCart, 600);
    window.addEventListener("lingano-cart-updated", loadCart);
    return () => { if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number); window.removeEventListener("lingano-cart-updated", loadCart); };
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollProgress }} />
      <div className="announcement">
        <span>🔔 میخوای زبان ترکی رو یاد بگیری؟ اینجا ترکیو با ویدیو فان یادبگیر 👀</span>
        <Link href="/subscription">پکیج‌ها و ثبت‌نام <ChevronLeft size={13} style={{ display: "inline" }} /></Link>
      </div>
      <header className="site-header">
        <div className="container nav-wrap">
          <Link href="/" className="brand" aria-label="ترکی با نازنین، صفحه اصلی"><img src={media.logo} alt="نازنین، مدرس ترکی استانبولی" width={49} height={49} decoding="async" style={{ borderRadius: "50%", objectFit: "cover", width: 49, height: 49 }} /><span style={{ fontWeight: 850, fontSize: 15 }}>ترکی با نازنین</span></Link>
          <nav className="desktop-nav" aria-label="منوی اصلی">
            {nav.map((item) => item.submenu ? (
              <div className="nav-item" key={item.href} onMouseEnter={() => setMenuReady(true)} onFocus={() => setMenuReady(true)}>
                <Link className={`nav-link ${pathname.startsWith("/courses") ? "active" : ""}`} href={item.href}>{item.label}<ChevronDown size={13} /></Link>
                <div className="course-menu">
                  {courses.slice(0, 6).map((course) => <Link href={`/courses/${course.slug}`} key={course.slug}>{menuReady ? <img src={course.image} alt="" loading="lazy" decoding="async" /> : <span className="course-menu-thumb" aria-hidden="true" />}<span>{course.shortTitle}</span></Link>)}
                  <Link href="/courses" style={{ gridColumn: "1/-1", justifyContent: "center", color: "var(--primary)", fontWeight: 800 }}>مشاهده همه دوره‌ها <ChevronLeft size={15} /></Link>
                </div>
              </div>
            ) : <Link key={item.href} href={item.href} className={`nav-link ${item.href === "/" ? pathname === "/" ? "active" : "" : pathname.startsWith(item.href) ? "active" : ""}`}>{item.label}</Link>)}
          </nav>
          <div className="nav-actions">
            <Link href="/cart" className="icon-btn" aria-label={`سبد خرید، ${cartCount} دوره`}><ShoppingBag size={19} />{cartCount > 0 && <span className="cart-count">{cartCount.toLocaleString("fa-IR")}</span>}</Link>
            <Link href="/my-account" className="btn btn-outline login-link"><UserRound size={17} /> ورود | عضویت</Link>
            <button ref={toggleRef} className="icon-btn menu-toggle" onClick={() => setOpen(true)} aria-label="باز کردن منو" aria-expanded={open} aria-controls="mobile-menu"><Menu size={21} /></button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && <div className="mobile-panel open">
          <motion.button className="mobile-backdrop" aria-label="بستن منو" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside id="mobile-menu" role="dialog" aria-modal="true" aria-label="منوی اصلی" className="mobile-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }}>
            <div className="mobile-head"><img src={media.logo} alt="نازنین" width={49} height={49} loading="lazy" decoding="async" style={{ borderRadius: "50%", width: 49, height: 49, objectFit: "cover" }} /><button ref={closeRef} className="icon-btn" onClick={() => { setOpen(false); toggleRef.current?.focus(); }} aria-label="بستن"><X size={20} /></button></div>
            <nav className="mobile-links">
              {nav.map((item) => <Link key={item.href} href={item.href} aria-current={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) || undefined} className={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) ? "active" : ""}>{item.label}<ChevronLeft size={15} style={{ float: "left", marginTop: 4 }} /></Link>)}
              <Link href="/application">پیج اینستاگرام نازنین</Link>
              <Link href="/contact-us">تماس با ما</Link>
              <Link href="/my-account" className="btn btn-primary"><UserRound size={17} /> ورود | عضویت</Link>
            </nav>
          </motion.aside>
        </div>}
      </AnimatePresence>
    </>
  );
}
