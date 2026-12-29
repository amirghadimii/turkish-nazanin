"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import { media } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { ConsultationForm } from "./consultation-form";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function SiteFooter() {
  const { isTr } = useLang();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" prefetch={false}><img src={media.logo} alt={isTr ? "Nazanin, Türkçe Eğitmeni" : "نازنین، مدرس ترکی استانبولی"} width={72} height={72} loading="lazy" decoding="async" style={{ borderRadius: "50%", width: 72, height: 72, objectFit: "cover" }} /></Link>
            <h3>{isTr ? "Ben Nazanin | İstanbul Türkçesi Eğitimi" : "نازنین هستم | آموزش زبان ترکی استانبولی"}</h3>
            <p>{isTr ? "🔔 Türkçe öğrenmek ister misin? Eğlenceli videolarla burada öğren 👀 🛑 Kırmızı öne çıkanlara mutlaka göz at 🇹🇷 TÖMER & TTC sertifikalı — Ders kayıtları ⬅️ DM" : "🔔 میخوای زبان ترکی رو یاد بگیری؟ اینجا ترکیو با ویدیو فان یادبگیر 👀 🛑 هایلایت قرمز رو حتما چک کن 🇹🇷 دارای مدارک تومر و TTC — ثبت نام کلاسها ⬅️ دایرکت"}</p>
            <div className="app-download"><img src={media.appLogo} alt="" width={40} height={40} loading="lazy" decoding="async" style={{ borderRadius: "50%", objectFit: "cover", width: 40, height: 40 }} /><div>{isTr ? "@turkish_nazaniin — 290 gönderi, 10,2B takipçi" : "@turkish_nazaniin — ۲۹۰ پست، ۱۰٫۲ هزار فالوئر"}</div><Link href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer">{isTr ? "Instagram" : "اینستاگرام"}</Link></div>
            <div className="socials">
              <a href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a href="https://www.youtube.com/@lingano_academy" target="_blank" rel="noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
              <a href="https://t.me/Lingano_com" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={17} /></a>
              <a href="https://www.linkedin.com/company/lingano/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            </div>
          </div>
          <div className="footer-col"><h3>{isTr ? "Eğitimler" : "آموزش‌ها"}</h3><ul className="footer-links">
            <li><Link href="/blog" prefetch={false}>{isTr ? "Reels Dersleri" : "آموزش‌های ریلز"}</Link></li>
            <li><Link href="/courses/turkish-conversation-10" prefetch={false}>{isTr ? "10 Ders Konuşma" : "مکالمه ۱۰ جلسه‌ای"}</Link></li>
            <li><Link href="/courses/turkish-inperson-20" prefetch={false}>{isTr ? "20 Ders Yüz Yüze" : "کلاس حضوری ۲۰ جلسه‌ای"}</Link></li>
            <li><Link href="/#home-reviews" prefetch={false}>{isTr ? "Günlük Cümleler" : "جمله‌های کاربردی"}</Link></li>
            <li><Link href="/faq" prefetch={false}>{isTr ? "Sıkça Sorulanlar" : "سوالات متداول"}</Link></li>
            <li><Link href="/terms-conditions" prefetch={false}>{isTr ? "Kullanım Koşulları" : "قوانین و مقررات"}</Link></li>
          </ul></div>
          <div className="footer-col"><h3>{isTr ? "Hızlı Erişim" : "دسترسی سریع"}</h3><ul className="footer-links">
            <li><Link href="/courses/turkish-business" prefetch={false}>{isTr ? "İş Türkçesi" : "ترکی بیزینسی"}</Link></li>
            <li><Link href="/courses/turkish-daily-life" prefetch={false}>{isTr ? "Seyahat & İstanbul Yaşamı" : "ترکی سفر و زندگی در استانبول"}</Link></li>
            <li><Link href="/placement-test" prefetch={false}>{isTr ? "Ücretsiz Seviye Testi" : "تعیین سطح رایگان"}</Link></li>
            <li><Link href="/service/ai" prefetch={false}>{isTr ? "AI Türkçe Koçu" : "دستیار هوشمند AI"}</Link></li>
            <li><Link href="/free-sessions" prefetch={false}>{isTr ? "Ücretsiz Dersler" : "جلسات رایگان"}</Link></li>
            <li><Link href="/services" prefetch={false}>{isTr ? "Hizmetlerimiz" : "خدمات آموزشی"}</Link></li>
            <li><Link href="/subscription" prefetch={false}>{isTr ? "Paketler & Abonelik" : "پکیج‌ها و اشتراک"}</Link></li>
            <li><Link href="/authors" prefetch={false}>{isTr ? "Nazanin Hakkında" : "درباره نازنین"}</Link></li>
            <li><Link href="/about-us" prefetch={false}>{isTr ? "Nazanin'in Hikayesi" : "داستان نازنین"}</Link></li>
            <li><Link href="/contact-us" prefetch={false}>{isTr ? "İletişim & DM" : "تماس و دایرکت"}</Link></li>
            <li><Link href="/application" prefetch={false}>{isTr ? "Instagram Sayfası" : "پیج اینستاگرام"}</Link></li>
          </ul></div>
          <div className="footer-contact"><h3>{isTr ? "DM ile Ders Kaydı" : "ثبت‌نام کلاس‌ها از دایرکت"}</h3><p>{isTr ? "Online ve İstanbul yüz yüze konuşma derslerine kayıt için @turkish_nazaniin Instagram hesabına DM atın veya danışmanlık için formu doldurun." : "برای ثبت‌نام کلاس مکالمه آنلاین و حضوری استانبول، در اینستاگرام @turkish_nazaniin دایرکت بدهید؛ یا فرم زیر را پر کنید تا برای مشاوره تماس بگیریم."}</p><ConsultationForm footer source="footer" /></div>
        </div>
        <div className="footer-bottom"><span>{isTr ? "© Tüm hakları «Nazanin ile Türkçe» (@turkish_nazaniin) adına saklıdır." : "© تمامی حقوق برای «ترکی با نازنین» (@turkish_nazaniin) محفوظ است."}</span><div className="footer-bottom-links"><Link href="/privacy" prefetch={false}>{isTr ? "Gizlilik Politikası" : "حریم خصوصی"}</Link><Link href="/terms-conditions" prefetch={false}>{isTr ? "Şartlar" : "قوانین و مقررات"}</Link><Link href="/contact-us" prefetch={false}>{isTr ? "Destek" : "پشتیبانی"}</Link></div></div>
      </div>
    </footer>
  );
}
