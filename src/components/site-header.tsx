"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronLeft, ChevronRight, Globe, Menu, ShoppingBag, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { media } from "@/lib/data";
import { formatNum, getLocalizedCourses, useLang } from "@/lib/i18n";

const navItems = [
  { fa: "خانه", tr: "Ana Sayfa", href: "/" },
  { fa: "دوره‌های ترکی", tr: "Kurslar", href: "/courses", submenu: true },
  { fa: "تعیین سطح", tr: "Seviye Testi", href: "/placement-test" },
  { fa: "دستیار هوشمند", tr: "AI Koç", href: "/service/ai" },
  { fa: "آموزش‌های ریلز", tr: "Reels Dersleri", href: "/blog" },
  { fa: "ترکی بیزینسی", tr: "İş Türkçesi", href: "/lingano-business" },
  { fa: "درباره نازنین", tr: "Hakkımda", href: "/about-us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, isTr, setLang, toggleLang } = useLang();
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [menuReady, setMenuReady] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const localizedCourses = getLocalizedCourses(lang);
  const DirChevron = isTr ? ChevronRight : ChevronLeft;

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) { setPrevPathname(pathname); setOpen(false); }

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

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
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div className="announcement">
        <span>{isTr ? "🔔 Türkçe öğrenmek ister misin? Eğlenceli videolarla İstanbul Türkçesi öğren 👀" : "🔔 میخوای زبان ترکی رو یاد بگیری؟ اینجا ترکیو با ویدیو فان یادبگیر 👀"}</span>
        <Link href="/subscription">{isTr ? "Paketler & Kayıt" : "پکیج‌ها و ثبت‌نام"} <DirChevron size={13} style={{ display: "inline" }} /></Link>
      </div>
      <header className="site-header">
        <div className="container nav-wrap">
          <button ref={toggleRef} className="icon-btn menu-toggle" onClick={() => setOpen(true)} aria-label={isTr ? "Menüyü aç" : "باز کردن منو"} aria-expanded={open} aria-controls="mobile-menu"><Menu size={21} /></button>
          <Link href="/" className="brand" aria-label={isTr ? "Nazanin ile Türkçe, Ana Sayfa" : "ترکی با نازنین، صفحه اصلی"}><img src={media.logo} alt={isTr ? "Nazanin, Türkçe Eğitmeni" : "نازنین، مدرس ترکی استانبولی"} width={46} height={46} decoding="async" /><span className="brand-name">{isTr ? "Nazanin ile Türkçe" : "ترکی با نازنین"}</span></Link>
          <nav className="desktop-nav" aria-label={isTr ? "Ana menü" : "منوی اصلی"}>
            {navItems.map((item) => item.submenu ? (
              <div className="nav-item" key={item.href} onMouseEnter={() => setMenuReady(true)} onFocus={() => setMenuReady(true)}>
                <Link className={`nav-link ${pathname.startsWith("/courses") ? "active" : ""}`} href={item.href}>{isTr ? item.tr : item.fa}<ChevronDown size={13} /></Link>
                <div className="course-menu">
                  {localizedCourses.slice(0, 6).map((course) => <Link href={`/courses/${course.slug}`} key={course.slug}>{menuReady ? <img src={course.image} alt="" loading="lazy" decoding="async" /> : <span className="course-menu-thumb" aria-hidden="true" />}<span>{course.shortTitle}</span></Link>)}
                  <Link href="/courses" style={{ gridColumn: "1/-1", justifyContent: "center", color: "var(--primary)", fontWeight: 800 }}>{isTr ? "Tüm Kursları Gör" : "مشاهده همه دوره‌ها"} <DirChevron size={15} /></Link>
                </div>
              </div>
            ) : <Link key={item.href} href={item.href} className={`nav-link ${item.href === "/" ? pathname === "/" ? "active" : "" : pathname.startsWith(item.href) ? "active" : ""}`}>{isTr ? item.tr : item.fa}</Link>)}
          </nav>
          <div className="nav-actions">
            <button type="button" className="lang-switch" onClick={toggleLang} aria-label={isTr ? "Farsçaya geç" : "تغییر زبان به ترکی استانبولی"} title={isTr ? "فارسی" : "Türkçe"}>
              <Globe size={15} />
              <span>{isTr ? "FA" : "TR"}</span>
            </button>
            <Link href="/cart" className="icon-btn" aria-label={isTr ? `Sepet, ${cartCount} kurs` : `سبد خرید، ${cartCount} دوره`}><ShoppingBag size={19} />{cartCount > 0 && <span className="cart-count">{formatNum(cartCount, lang)}</span>}</Link>
            <Link href="/my-account" className="btn btn-outline login-link"><UserRound size={17} /> {isTr ? "Giriş | Üyelik" : "ورود | عضویت"}</Link>
          </div>
        </div>
      </header>
      <div className={`mobile-panel ${open ? "open" : ""}`} aria-hidden={!open || undefined} inert={!open || undefined}>
        <button className="mobile-backdrop" aria-label={isTr ? "Menüyü kapat" : "بستن منو"} tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); toggleRef.current?.focus(); }} />
        <aside id="mobile-menu" role="dialog" aria-modal="true" aria-label={isTr ? "Ana menü" : "منوی اصلی"} className="mobile-drawer">
          <div className="mobile-head"><img src={media.logo} alt={isTr ? "Nazanin" : "نازنین"} width={46} height={46} loading="lazy" decoding="async" /><button ref={closeRef} className="icon-btn" onClick={() => { setOpen(false); toggleRef.current?.focus(); }} aria-label={isTr ? "Kapat" : "بستن"}><X size={20} /></button></div>
          <div className="mobile-lang-row" role="group" aria-label={isTr ? "Dil seçimi" : "انتخاب زبان"}>
            <button type="button" className={`lang-pill ${!isTr ? "active" : ""}`} onClick={() => setLang("fa")}>🇮🇷 فارسی</button>
            <button type="button" className={`lang-pill ${isTr ? "active" : ""}`} onClick={() => setLang("tr")}>🇹🇷 Türkçe</button>
          </div>
          <nav className="mobile-links">
            {navItems.map((item) => <Link key={item.href} href={item.href} aria-current={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) || undefined} className={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) ? "active" : ""}><span>{isTr ? item.tr : item.fa}</span><DirChevron size={15} /></Link>)}
            <Link href="/application"><span>{isTr ? "Nazanin Instagram Sayfası" : "پیج اینستاگرام نازنین"}</span><DirChevron size={15} /></Link>
            <Link href="/contact-us"><span>{isTr ? "İletişim" : "تماس با ما"}</span><DirChevron size={15} /></Link>
            <Link href="/my-account" className="btn btn-primary"><UserRound size={17} /> {isTr ? "Giriş | Üyelik" : "ورود | عضویت"}</Link>
          </nav>
        </aside>
      </div>
    </>
  );
}
