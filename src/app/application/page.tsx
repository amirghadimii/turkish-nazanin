import type { Metadata } from "next";
import Link from "next/link";
import { BellRing, BrainCircuit, CheckCircle2, ChevronLeft, ExternalLink, LayoutDashboard, Smartphone, UserCheck } from "lucide-react";
import { FaqAccordion } from "@/components/home-interactions";
import { Reveal } from "@/components/reveal";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "پیج اینستاگرام نازنین | @turkish_nazaniin", description: "دوره‌ها، ریلزهای روزانه، هایلایت‌های آموزشی و تمرین ترکی با نازنین." };
const appFaqs = [
  { q: "چطور ریلزهای روزانه نازنین را دنبال کنم؟", a: "کافی است پیج @turkish_nazaniin را در اینستاگرام فالو کنید و از هایلایت قرمز و سری روزانه شروع کنید." },
  { q: "هایلایت‌های مهم پیج کدام‌ها هستند؟", a: "هایلایت‌های «دوره»، «کلمات و اصطلاح»، «تکنیک shadowing»، «آموزشی» و «سوال و جواب» مهم‌ترین بخش‌های آموزشی پیج هستند." },
  { q: "ثبت‌نام کلاس‌ها از کجا انجام می‌شود؟", a: "ثبت‌نام کلاس مکالمه ۱۰ جلسه‌ای آنلاین و حضوری استانبول و کلاس حضوری ۲۰ جلسه‌ای از طریق دایرکت اینستاگرام انجام می‌شود." },
  { q: "آیا این سایت روی موبایل مثل اپلیکیشن کار می‌کند؟", a: "بله، کل سایت برای موبایل کاملاً ریسپانسیو طراحی شده و می‌توانید آزمون تعیین سطح، مربی هوشمند ترکی و آموزش‌ها را راحت روی گوشی استفاده کنید." },
];

export default function ApplicationPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link href="/"><T fa="خانه" tr="Ana Sayfa" /></Link><ChevronLeft size={13} className="dir-flip" /><span><T fa="پیج اینستاگرام نازنین" tr="Nazanin Instagram" /></span></div>
          <div className="app-hero">
            <div>
              <span className="eyebrow"><T fa="آکادمی زبان ترکی با نازنین" tr="Nazanin ile Türkçe" /></span>
              <h1><T fa="ترکی استانبولی، هر روز در موبایل تو" tr="İstanbul Türkçesi Her Gün Cebinde" /></h1>
              <p><T fa="۲۹۰ پست و ریلز آموزشی، ۱۰ هایلایت کاربردی، تمرین Shadowing و مربی هوشمند ترکی؛ همه همیشه در دسترس موبایل تو." tr="290 eğitim gönderisi, 10 pratik öne çıkan seri, Shadowing tekniği ve yapay zekâ Türkçe koçu her an telefonunda." /></p>
              <div className="store-buttons">
                <a className="btn btn-primary" href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer"><ExternalLink size={17} /> @turkish_nazaniin</a>
                <Link className="btn btn-outline" href="/service/ai"><BrainCircuit size={18} /> <T fa="مربی هوشمند ترکی" tr="AI Türkçe Koçu" /></Link>
              </div>
            </div>
            <img src="/sections/method-daily-reels.jpg" alt="یادگیری ترکی استانبولی با موبایل" width={800} height={450} style={{ width: "100%", borderRadius: 26, aspectRatio: "16/10", objectFit: "cover", boxShadow: "var(--shadow)" }} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
      <section className="news-strip">
        <div className="container stats">
          <div className="stat"><strong>۲۹۰</strong><span>پست و ریلز آموزشی</span></div>
          <div className="stat"><strong>۱۰٫۲ هزار</strong><span>فالوئر اینستاگرام</span></div>
          <div className="stat"><strong>۱۰</strong><span>هایلایت آموزشی</span></div>
          <div className="stat"><strong>تومر + TTC</strong><span>مدارک مدرس</span></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal className="section-heading"><span className="eyebrow"><T fa="یادگیری هوشمندانه" tr="Akıllı Öğrenme" /></span><h2><T fa="چرا یادگیری روزانه با نازنین نتیجه می‌دهد؟" tr="Nazanin ile Günlük Öğrenme Neden İşe Yarar?" /></h2></Reveal>
          <div className="learning-grid">
            {[
              { title: "سری روزانه و مسیر مشخص", text: "هر روز ۵ لغت و ۵ جمله کاربردی با تلفظ و مثال واقعی برای استفاده فوری.", img: "/sections/method-daily-reels.jpg", Icon: LayoutDashboard },
              { title: "استمرار روزانه بدون خستگی", text: "ویدیوهای کوتاه و فان باعث می‌شود هر روز بدون فشار ترکی تمرین کنی.", img: "/courses/turkish-daily-series.jpg", Icon: BellRing },
              { title: "اصلاح مستقیم اشتباه‌ها", text: "نازنین اشتباه‌های رایج زبان‌آموزها را دقیق و صمیمی در ریلزها و کلاس‌ها اصلاح می‌کند.", img: "/courses/turkish-inperson-20.jpg", Icon: UserCheck },
              { title: "تکنیک Shadowing و مکالمه واقعی", text: "تمرین هم‌زمان شنیدار و گفتار برای رسیدن به لهجه و روانی استانبولی.", img: "/sections/method-shadowing.jpg", Icon: BrainCircuit },
            ].map((feature, index) => (
              <Reveal className="learning-card half" delay={index * .06} key={feature.title}>
                <img src={feature.img} alt={feature.title} width={800} height={450} loading="lazy" decoding="async" />
                <div className="learning-copy">
                  <span className="eco-icon" style={{ marginBottom: 12 }}><feature.Icon size={22} /></span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section business-section">
        <div className="container business-grid">
          <Reveal className="business-copy">
            <span className="eyebrow" style={{ color: "var(--lime)" }}>یادگیری آسان با موبایل</span>
            <h2>همه‌چیز برای یک یادگیری ماندگار</h2>
            <p>دوره‌ها، ریلزهای روزانه، تعیین سطح رایگان و مربی هوشمند ترکی همیشه کنار تو هستند تا مسیر پیشرفتت متوقف نشود.</p>
            <ul className="check-list" style={{ marginTop: 24 }}>
              {["دسترسی آسان روی موبایل بدون نیاز به نصب اپ سنگین", "پخش تلفظ صوتی ترکی استانبولی", "آزمون تعیین سطح ۵ دقیقه‌ای رایگان", "ثبت‌نام سریع کلاس آنلاین و حضوری از دایرکت"].map((item) => <li key={item} style={{ color: "#ddd4ed" }}><CheckCircle2 color="var(--lime)" />{item}</li>)}
            </ul>
          </Reveal>
          <Reveal><img src="/courses/turkish-daily-life.jpg" alt="زندگی در استانبول" width={800} height={450} style={{ width: "100%", borderRadius: 24, aspectRatio: "16/10", objectFit: "cover" }} loading="lazy" decoding="async" /></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container faq-layout">
          <div className="faq-intro"><Smartphone size={44} color="var(--primary)" /><h2>سوالات متداول</h2><p>پاسخ سؤالات رایج درباره پیج، هایلایت‌ها و کلاس‌ها.</p></div>
          <FaqAccordion items={appFaqs} />
        </div>
      </section>
    </main>
  );
}
