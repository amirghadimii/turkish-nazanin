"use client";

import { ChevronDown, ChevronLeft, ChevronRight, GraduationCap, Headphones, Pause, Play, Quote, Star, Volume2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { getLocalizedFaqs, getLocalizedReviews, useLang } from "@/lib/i18n";

const previewPhrases = [
  { tr: "Bakar mısınız? Kart geçiyor mu?", fa: "ببخشید! کارت بانکی قبول می‌کنید؟", tag: "خرید در استانبول" },
  { tr: "Benim adım Nazanin.", fa: "اسم من نازنین است (بدون var!)", tag: "نکته طلایی گرامر" },
  { tr: "Hadi ya! Yok artık, boş ver!", fa: "جدی می‌گی؟ امکان نداره، ولش کن!", tag: "اصطلاحات روزمره" },
];

export function HeroVideo() {
  const { isTr } = useLang();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);

  const speakTurkish = (text: string, idx: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "tr-TR";
    utter.rate = 0.92;
    utter.onstart = () => setSpeakingIdx(idx);
    utter.onend = () => setSpeakingIdx(null);
    utter.onerror = () => setSpeakingIdx(null);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="video-shell">
      <div className="visual-float right hero-float-pill" aria-hidden="true">
        <span className="hero-float-icon"><GraduationCap size={17} /></span>
        <div><strong>TÖMER + TTC</strong><small>{isTr ? "Sertifikalı" : "دارای مدرک"}</small></div>
      </div>
      <div className="visual-float left hero-float-pill" aria-hidden="true">
        <span className="hero-float-icon"><Headphones size={17} /></span>
        <div><strong>Shadowing</strong><small>{isTr ? "Günlük Pratik" : "تمرین روزانه"}</small></div>
      </div>

      {previewOpen ? (
        <div className="video-poster-button hero-preview-player" role="region" aria-label={isTr ? "Örnek Türkçe dersi" : "پیش‌نمایش تعاملی درس ترکی"}>
          <div className="hero-preview-head">
            <span>{isTr ? "🎧 30 Saniyelik Örnek Ders" : "🎧 پیش‌نمایش ۳۰ ثانیه‌ای ریلز نازنین"}</span>
            <button type="button" className="icon-btn" style={{ width: 34, height: 34 }} onClick={() => { if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel(); setPreviewOpen(false); }} aria-label={isTr ? "Kapat" : "بستن پیش‌نمایش"}>
              <X size={16} />
            </button>
          </div>
          <div className="preview-phrases">
            {previewPhrases.map((item, idx) => (
              <button type="button" key={item.tr} className={`preview-phrase ${speakingIdx === idx ? "speaking" : ""}`} onClick={() => speakTurkish(item.tr, idx)}>
                <span className="preview-phrase-audio" aria-hidden="true"><Volume2 size={16} /></span>
                <div className="preview-phrase-copy">
                  <strong dir="ltr">{item.tr}</strong>
                  <span>{isTr ? item.tag : `${item.fa} · ${item.tag}`}</span>
                </div>
              </button>
            ))}
          </div>
          <a href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer" className="btn btn-primary hero-profile-cta" style={{ width: "100%" }}>
            {isTr ? "290 Reels Dersi Instagram'da İzle" : "تماشای ۲۹۰ ریلز در @turkish_nazaniin"}
          </a>
        </div>
      ) : (
        <div className="video-poster-button hero-profile-card">
          <button type="button" className="hero-play-trigger" onClick={() => setPreviewOpen(true)} aria-label={isTr ? "Örnek dersi dinle" : "پخش نمونه آموزش صوتی نازنین"}>
            <img src="/nazanin.jpg" alt={isTr ? "Nazanin, İstanbul Türkçesi eğitmeni" : "نازنین، مدرس ترکی استانبولی"} width={132} height={132} fetchPriority="high" decoding="async" className="hero-profile-avatar" />
            <span className="hero-mini-play" aria-hidden="true"><Play size={16} fill="currentColor" /></span>
          </button>
          <strong className="hero-profile-title">{isTr ? "Ben Nazanin | İstanbul Türkçesi Eğitimi" : "نازنین هستم | آموزش زبان ترکی استانبولی"}</strong>
          <span className="hero-profile-meta">{isTr ? <>🇹🇷 TÖMER ve TTC Sertifikalı<br />290 Eğitim Gönderisi · 10,2B Takipçi</> : <>🇹🇷 دارای مدارک تومر و TTC<br />۲۹۰ پست آموزشی · ۱۰٫۲ هزار فالوئر</>}</span>
          <div className="hero-card-actions">
            <button type="button" className="btn btn-primary hero-profile-cta" onClick={() => setPreviewOpen(true)}>
              <Play size={15} fill="currentColor" /> {isTr ? "Örnek Dersi Dinle" : "تست تلفظ و نمونه درس"}
            </button>
            <a href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer" className="btn btn-outline hero-profile-cta">
              @turkish_nazaniin
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function ReviewsSlider() {
  const { lang, isTr } = useLang();
  const reviews = getLocalizedReviews(lang);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % reviews.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, reviews.length]);
  const move = (direction: number) => setIndex((value) => (value + direction + reviews.length) % reviews.length);
  const translateSign = isTr ? -1 : 1;
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="review-window"><div className="review-track" style={{ transform: `translateX(${translateSign * index * 100}%)` }}>{reviews.map((review) => <div className="review-slide" key={review.name}><article className="review-card"><Quote className="quote-icon" size={38} fill="currentColor" /><p className="review-text">«{review.text}»</p><div className="reviewer"><img src={review.image} alt={review.name} width={52} height={52} loading="lazy" decoding="async" /><div><strong>{review.name}</strong><span>{review.role}</span></div><div className="review-stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div></div></article></div>)}</div></div>
      <div className="slider-dots">{reviews.map((review, i) => <button key={review.name} className={`slider-dot ${i === index ? "active" : ""}`} onClick={() => setIndex(i)} aria-label={isTr ? `Cümle ${i + 1}` : `جمله ${i + 1}`} aria-current={i === index || undefined} />)}<button className="icon-btn" style={{ marginInlineStart: 8 }} onClick={() => setPaused((v) => !v)} aria-label={paused ? (isTr ? "Otomatik oynat" : "پخش خودکار") : (isTr ? "Otomatik oynatmayı durdur" : "توقف پخش خودکار")}>{paused ? <Play size={12} /> : <Pause size={12} />}</button></div>
      <div className="slider-controls" style={{ justifyContent: "center" }}><button className="icon-btn" onClick={() => move(-1)} aria-label={isTr ? "Önceki cümle" : "جمله قبلی"}>{isTr ? <ChevronLeft size={19} /> : <ChevronRight size={19} />}</button><button className="icon-btn" onClick={() => move(1)} aria-label={isTr ? "Sonraki cümle" : "جمله بعدی"}>{isTr ? <ChevronRight size={19} /> : <ChevronLeft size={19} />}</button></div>
    </div>
  );
}

export function FaqAccordion({ items }: { items?: { q: string; a: string }[] }) {
  const { lang } = useLang();
  const list = items ?? getLocalizedFaqs(lang);
  const [open, setOpen] = useState(0);
  return <div className="accordion">{list.map((item, index) => <div className={`accordion-item ${open === index ? "open" : ""}`} key={item.q}><button className="accordion-trigger" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index} aria-controls={`faq-answer-${index}`}><span>{item.q}</span><ChevronDown size={19} /></button><div className="accordion-answer" id={`faq-answer-${index}`}><div><p>{item.a}</p></div></div></div>)}</div>;
}
