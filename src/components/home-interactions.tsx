"use client";

import { ChevronDown, ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { faqs, media, reviews } from "@/lib/data";

export function HeroVideo() {
  return (
    <div className="video-shell">
      <a href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer" className="video-poster-button" aria-label="پیج اینستاگرام نازنین، مدرس ترکی استانبولی" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, background: "linear-gradient(150deg,#ffffff,#f1ecff)", textAlign: "center", padding: 28, aspectRatio: "auto", minHeight: 420 }}>
        <img src="/nazanin.jpg" alt="نازنین، مدرس ترکی استانبولی" width={132} height={132} fetchPriority="high" decoding="async" style={{ borderRadius: "50%", objectFit: "cover", width: 132, height: 132, flex: "0 0 auto", border: "5px solid white", boxShadow: "0 16px 40px rgba(66,34,125,.25)" }} />
        <strong style={{ fontSize: 19 }}>نازنین هستم | آموزش زبان ترکی استانبولی</strong>
        <span style={{ color: "var(--muted)", fontSize: 13, lineHeight: 2 }}>🇹🇷 دارای مدارک تومر و TTC<br />۲۹۰ پست آموزشی · ۱۰٫۲ هزار فالوئر</span>
        <span className="btn btn-primary" style={{ minHeight: 46 }}>@turkish_nazaniin در اینستاگرام</span>
      </a>
    </div>
  );
}

export function ReviewsSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % reviews.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);
  const move = (direction: number) => setIndex((value) => (value + direction + reviews.length) % reviews.length);
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="review-window"><div className="review-track" style={{ transform: `translateX(${index * 100}%)` }}>{reviews.map((review) => <div className="review-slide" key={review.name}><article className="review-card"><Quote className="quote-icon" size={38} fill="currentColor" /><p className="review-text">«{review.text}»</p><div className="reviewer"><img src={review.image} alt={review.name} loading="lazy" decoding="async" /><div><strong>{review.name}</strong><span>{review.role}</span></div><div className="review-stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div></div></article></div>)}</div></div>
      <div className="slider-dots">{reviews.map((review, i) => <button key={review.name} className={`slider-dot ${i === index ? "active" : ""}`} onClick={() => setIndex(i)} aria-label={`جمله ${i + 1}`} aria-current={i === index || undefined} />)}<button className="icon-btn" style={{ marginRight: 8 }} onClick={() => setPaused((v) => !v)} aria-label={paused ? "پخش خودکار" : "توقف پخش خودکار"}>{paused ? <Play size={12} /> : <Pause size={12} />}</button></div>
      <div className="slider-controls" style={{ justifyContent: "center" }}><button className="icon-btn" onClick={() => move(-1)} aria-label="جمله قبلی"><ChevronRight size={19} /></button><button className="icon-btn" onClick={() => move(1)} aria-label="جمله بعدی"><ChevronLeft size={19} /></button></div>
    </div>
  );
}

export function FaqAccordion({ items = faqs }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return <div className="accordion">{items.map((item, index) => <div className={`accordion-item ${open === index ? "open" : ""}`} key={item.q}><button className="accordion-trigger" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index} aria-controls={`faq-answer-${index}`}><span>{item.q}</span><ChevronDown size={19} /></button><div className="accordion-answer" id={`faq-answer-${index}`}><div><p>{item.a}</p></div></div></div>)}</div>;
}
