import type { Metadata } from "next";
import Link from "next/link";
import { BrainCircuit, Check, ChevronLeft, Cpu, Globe2, MessageCircleMore, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { FaqAccordion } from "@/components/home-interactions";
import { LingoPractice } from "@/components/lingo-practice";
import { Reveal } from "@/components/reveal";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "تمرین جمله‌های ترکی استانبولی", description: "تمرین مکالمه، اصلاح متن و یادگیری شخصی‌سازی‌شده با مربی هوشمند ترکی." };
const lingoFaqs = [
  { q: "تمرین روزانه جمله‌ها چطور به یادگیری کمک می‌کند؟", a: "مربی هوشمند با تمرین مکالمه، اصلاح متن ترکی و رفع اشتباه‌های رایج (مثل اضافه کردن var در معرفی اسم)، یک همراه همیشه در دسترس برای یادگیری کاربردی است." },
  { q: "آیا استفاده از مربی هوشمند رایگان است؟", a: "بله، تحلیل‌گر قواعد ترکی استانبولی همیشه به‌صورت رایگان در همین صفحه در دسترس است." },
  { q: "حریم خصوصی من محفوظ است؟", a: "اطلاعات شخصی برای ارائه و بهبود خدمت استفاده می‌شود و طبق سیاست حریم خصوصی، به اشخاص ثالث فروخته نمی‌شود." },
  { q: "چطور با پشتیبانی ارتباط بگیرم؟", a: "از طریق دایرکت اینستاگرام @turkish_nazaniin یا صفحه تماس با ما می‌توانید سؤالات خود را مطرح کنید." },
];

export default function LingoPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link href="/"><T fa="خانه" tr="Ana Sayfa" /></Link><ChevronLeft size={13} className="dir-flip" /><span><T fa="دستیار هوشمند ترکی" tr="AI Türkçe Koçu" /></span></div>
          <div className="app-hero">
            <div>
              <span className="eyebrow"><T fa="مربی هوشمند ترکی با نازنین" tr="Nazanin AI Türkçe Koçu" /></span>
              <h1><T fa="تمرین جمله‌های واقعی ترکی استانبولی" tr="Gerçek İstanbul Türkçesi Cümleleriyle Pratik Yap" /></h1>
              <p><T fa="جمله‌های ترکی خود را بنویسید، اشتباه‌های رایج را همان لحظه اصلاح کنید و برای مکالمه روزمره در استانبول تمرین کنید." tr="Türkçe cümlelerini yaz, yaygın hataları anında düzelt ve İstanbul'da günlük konuşma pratiği yap." /></p>
              <a href="#lingo-demo" className="btn btn-primary" style={{ marginTop: 22 }}><T fa="امتحان ابزار تمرین" tr="Pratik Aracını Dene" /> <Sparkles size={16} /></a>
              <div className="social-proof"><span className="eco-icon" style={{ width: 40, height: 40 }}><UsersRound size={20} /></span><strong><T fa="۱۰٫۲ هزار+ زبان‌آموز همراه نازنین" tr="10,2B+ takipçi ve öğrenci" /></strong></div>
            </div>
            <img src="/courses/turkish-daily-series.jpg" alt="مربی هوشمند تمرین ترکی استانبولی" width={800} height={450} style={{ width: "100%", borderRadius: 25, aspectRatio: "16/10", objectFit: "cover" }} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="values-grid">
            {[
              { faTitle: "اصلاح خطاهای رایج ترکی", trTitle: "Yaygın Hataları Düzeltme", faText: "تشخیص خطاهای پرکاربرد فارسی‌زبان‌ها در ترکی مثل var اضافه و املای دقیق ترکی.", trText: "Yaygın yazım ve gramer hatalarını anında yakalar ve açıklar.", Icon: BrainCircuit },
              { faTitle: "تمرین مکالمه تعاملی", trTitle: "Etkileşimli Konuşma Pratiği", faText: "ادامه گفت‌وگو با سؤالات واقعی به سبک تکنیک Shadowing.", trText: "Shadowing tekniğine uygun takip sorularıyla akıcılık pratiği.", Icon: Cpu },
              { faTitle: "دسترسی سریع و دوزبانه", trTitle: "Hızlı ve Çift Dilli Erişim", faText: "قابل استفاده روی موبایل، تبلت و لپ‌تاپ در هر لحظه از روز.", trText: "Mobil, tablet ve bilgisayarda her an pratik yapmaya hazır.", Icon: Globe2 },
            ].map((item) => (
              <Reveal className="value-card" key={item.faTitle}>
                <span className="eco-icon"><item.Icon size={24} /></span>
                <h3><T fa={item.faTitle} tr={item.trTitle} /></h3>
                <p><T fa={item.faText} tr={item.trText} /></p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft" id="lingo-demo">
        <div className="container contact-grid">
          <Reveal className="story-copy">
            <span className="eyebrow"><T fa="نسخه تعاملی" tr="Canlı Pratik" /></span>
            <h2><T fa="یک تمرین واقعی با مربی زبان ترکی" tr="Türkçe Koçunla Gerçek Pratik" /></h2>
            <p><T fa="متن ترکی استانبولی خود را وارد کنید و بازخورد دریافت کنید؛ هم خطاهای رایج اصلاح می‌شود و هم آمار واژگان و سؤالات مکالمه دریافت می‌کنید." tr="Türkçe cümlelerini yaz ve anında düzeltme, kelime istatistiği ve konuşma soruları al." /></p>
            <ul className="check-list">
              <li><Check /><T fa="اصلاح خطاهای رایج و بازنویسی متن ترکی" tr="Yaygın Türkçe hatalarını düzeltme ve yeniden yazım" /></li>
              <li><Check /><T fa="تمرین ادامه گفت‌وگو با سؤالات واقعی" tr="Gerçek günlük sorularla konuşmayı sürdürme" /></li>
              <li><Check /><T fa="آمار واژه و نکات آموزشی قابل‌استفاده" tr="Kelime analizi ve pratik ipuçları" /></li>
            </ul>
          </Reveal>
          <Reveal delay={.1}><LingoPractice /></Reveal>
        </div>
      </section>
      <section className="section business-section">
        <div className="container business-grid">
          <Reveal className="business-copy">
            <MessageCircleMore size={48} color="var(--lime)" />
            <h2><T fa="همراه تمرین ۲۴ ساعته ترکی استانبولی" tr="7/24 İstanbul Türkçesi Pratik Arkadaşın" /></h2>
            <p><T fa="هر زمان در روز فرصت تمرین داشتی، جمله‌هایت را بنویس، بازخورد بگیر و کنار کلاس‌های نازنین سرعت یادگیری‌ات را چند برابر کن." tr="Günün her saatinde cümlelerini test et, geri bildirim al ve Nazanin'in dersleriyle hızla ilerle." /></p>
            <Link href="/subscription#pricing" className="btn btn-light" style={{ marginTop: 20 }}><T fa="مشاهده پکیج‌ها و کلاس‌ها" tr="Paketleri & Kursları Gör" /></Link>
          </Reveal>
          <Reveal><img src="/sections/method-shadowing.jpg" alt="تمرین مکالمه ترکی استانبولی" width={800} height={450} style={{ width: "100%", borderRadius: 22, aspectRatio: "16/10", objectFit: "cover" }} loading="lazy" decoding="async" /></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container faq-layout">
          <div className="faq-intro">
            <BrainCircuit size={46} color="var(--primary)" />
            <h2><T fa="سوالات متداول" tr="Sıkça Sorulan Sorular" /></h2>
            <p><T fa="شاید جواب سؤالتان اینجا باشد." tr="Aradığınız yanıt burada olabilir." /></p>
            <div className="guarantee"><ShieldCheck size={17} /> <T fa="تمرین رایگان و همیشگی جمله‌های ترکی استانبولی" tr="Ücretsiz ve her zaman erişilebilir Türkçe pratiği" /></div>
          </div>
          <FaqAccordion items={lingoFaqs} />
        </div>
      </section>
    </main>
  );
}
