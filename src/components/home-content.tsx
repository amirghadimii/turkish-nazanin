"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, BookOpen, BrainCircuit, Briefcase, Check, CheckCircle2, ChevronLeft, ChevronRight, CirclePlay, Clock3, Coffee, Globe2, GraduationCap, Headphones, HelpCircle, MapPin, MessageCircle, Plane, PlayCircle, Sparkles, Target, Users, UsersRound } from "lucide-react";
import { courses, media } from "@/lib/data";
import { getLocalizedHighlights, getLocalizedPosts, getLocalizedReviews, getLocalizedTeachers, useLang, type HighlightItem } from "@/lib/i18n";
import { CourseCard } from "@/components/course-card";
import { ConsultationForm } from "@/components/consultation-form";
import { FaqAccordion, HeroVideo, ReviewsSlider } from "@/components/home-interactions";
import { Reveal } from "@/components/reveal";

const highlightIcons: Record<HighlightItem["key"], typeof GraduationCap> = {
  courses: GraduationCap,
  students: Users,
  words: BookOpen,
  shadowing: Headphones,
  lessons: PlayCircle,
  qa: HelpCircle,
  turkey: MapPin,
  daily: Sparkles,
};

const stepsFa = [
  { title: "هایلایت قرمز رو چک کن", text: "قبل از هر چیز هایلایت قرمز پیج @turkish_nazaniin را ببین؛ همان‌طور که خود نازنین در بیو گفته است." },
  { title: "از ریلزهای روزانه شروع کن", text: "سری روزانه آموزش ترکی از روز ۱ در پیج است؛ هر روز پنج لغت یا پنج جمله کاربردی با تلفظ." },
  { title: "هایلایت‌ها را مرور کن", text: "«کلمات و اصطلاح»، «تکنیک shadowing»، «آموزشی» و «سوال و جواب» مسیر رایگان یادگیری توست." },
  { title: "برای کلاس دایرکت بده", text: "ثبت‌نام کلاس مکالمه ۱۰ جلسه‌ای آنلاین و حضوری استانبول و کلاس حضوری ۲۰ جلسه‌ای از دایرکت انجام می‌شود." },
  { title: "هر روز تمرین کن", text: "نازنین خودش ترکی را در ۴ تا ۶ ماه با روزی ۲ تا ۳ ساعت تمرین یاد گرفته؛ استمرار روزانه کلید روانی است." },
];

const stepsTr = [
  { title: "Kırmızı Öne Çıkanlara Göz At", text: "İlk olarak @turkish_nazaniin biyografisinde belirtildiği gibi kırmızı öne çıkanları incele." },
  { title: "Günlük Reels Serisinden Başla", text: "1. günden başlayan günlük Türkçe eğitim serisi; her gün telaffuzlu 5 kelime veya 5 pratik cümle." },
  { title: "Öne Çıkanları Tekrar Et", text: "«Kelime & Deyim», «Shadowing Tekniği», «Eğitim» ve «Soru-Cevap» ücretsiz öğrenme yolun." },
  { title: "Ders İçin DM Gönder", text: "10 derslik online & İstanbul yüz yüze konuşma ve 20 derslik yüz yüze sınıf kayıtları Instagram DM üzerinden yapılır." },
  { title: "Her Gün Pratik Yap", text: "Nazanin kendi deneyimini günde 2–3 saat düzenli pratikle 4–6 ayda kazandı; günlük süreklilik akıcılığın anahtarıdır." },
];

export function HomeContent() {
  const { lang, isTr } = useLang();
  const reviews = getLocalizedReviews(lang);
  const highlights = getLocalizedHighlights(lang);
  const teachers = getLocalizedTeachers(lang);
  const posts = getLocalizedPosts(lang);
  const steps = isTr ? stepsTr : stepsFa;
  const DirArrow = isTr ? ArrowRight : ArrowLeft;
  const DirChevron = isTr ? ChevronRight : ChevronLeft;

  return (
    <main>
      <section className="hero">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-badge"><Sparkles size={14} /> {isTr ? "🇹🇷 TÖMER & TTC Sertifikalı — @turkish_nazaniin" : "🇹🇷 دارای مدارک تومر و TTC — @turkish_nazaniin"}</div>
              <h1>
                {isTr ? (
                  <>Türkçe öğrenmek ister misin? <span>Eğlenceli videolarla burada öğren 👀</span></>
                ) : (
                  <>میخوای زبان ترکی رو یاد بگیری؟ <span>اینجا ترکیو با ویدیو فان یادبگیر 👀</span></>
                )}
              </h1>
              <p className="hero-subtitle">
                {isTr
                  ? "Ben Nazanin, İstanbul Türkçesi eğitmeniyim; Türkiye'de seyahat, günlük yaşam ve iş hayatı için gerçek konuşma dersleri — online ve İstanbul'da yüz yüze."
                  : "نازنین هستم، مدرس زبان ترکی استانبولی؛ مکالمه واقعی برای سفر، زندگی و کار در ترکیه — آنلاین و حضوری در استانبول."}
              </p>
              <div className="hero-cta-row">
                <a className="btn btn-primary" href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer">{isTr ? "DM ile Derslere Kayıt Ol" : "ثبت‌نام کلاس‌ها از دایرکت"} <DirArrow size={18} /></a>
                <Link className="btn btn-outline" href="/courses"><CirclePlay size={21} /> {isTr ? "Eğitim Kurslarını İncele" : "مشاهده دوره‌های آموزشی"}</Link>
              </div>
              <div className="social-proof">
                <div className="avatars">{reviews.slice(0, 3).map((review) => <img src={review.image} alt="" key={review.name} width={39} height={39} loading="lazy" decoding="async" />)}</div>
                <div>{isTr ? <><strong>10,2B</strong> Instagram takipçisi — 290 eğitim gönderisi</> : <><strong>۱۰٫۲ هزار</strong> فالوئر در اینستاگرام — ۲۹۰ پست آموزشی</>}</div>
              </div>
            </div>
            <div className="hero-visual"><HeroVideo /></div>
          </div>
          <div className="stats-wrap">
            <div className="stats">
              <div className="stat"><strong>{isTr ? "290" : "۲۹۰"}</strong><span>{isTr ? "Eğitim gönderisi ve Reels" : "پست و ریلز آموزشی در پیج"}</span></div>
              <div className="stat"><strong>{isTr ? "10,2B" : "۱۰٫۲ هزار"}</strong><span>{isTr ? "@turkish_nazaniin takipçi" : "فالوئر @turkish_nazaniin"}</span></div>
              <div className="stat"><strong>{isTr ? "10" : "۱۰"}</strong><span>{isTr ? "Eğitim & günlük öne çıkanlar" : "هایلایت آموزشی و روزمرگی"}</span></div>
              <div className="stat"><strong>{isTr ? "TÖMER + TTC" : "تومر + TTC"}</strong><span>{isTr ? "Eğitmen sertifikaları" : "مدارک مدرس"}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="news-strip" aria-label={isTr ? "Nazanin öne çıkanları" : "هایلایت‌های پیج نازنین"}>
        <h2 className="news-title">{isTr ? "Sayfa Öne Çıkanları — 🛑 Kırmızı öne çıkanlara mutlaka göz at" : "هایلایت‌های پیج — 🛑 هایلایت قرمز رو حتما چک کن"}</h2>
        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((set) => highlights.map((logo) => {
              const Icon = highlightIcons[logo.key];
              return (
                <a className={`news-logo ${logo.featured ? "is-featured" : ""}`} href={logo.href} target="_blank" rel="noreferrer" key={`${set}-${logo.key}`} aria-hidden={set === 1 || undefined} tabIndex={set === 1 ? -1 : undefined}>
                  <span className="highlight-icon" aria-hidden="true"><Icon size={18} /></span>
                  <span className="highlight-label">{logo.alt}</span>
                </a>
              );
            }))}
          </div>
        </div>
      </section>

      <section className="section courses-home" id="courses">
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">{isTr ? "Her Hedefe Uygun Eğitim" : "یادگیری برای هر هدف"}</span>
            <h2>{isTr ? "Nazanin'in İstanbul Türkçesi Dersleri" : "کلاس‌های ترکی استانبولی نازنین"}</h2>
            <p>{isTr ? "10 ders online ve İstanbul yüz yüze konuşma, 20 ders yüz yüze sınıf ve iş Türkçesi — kayıtlar DM ile." : "مکالمه ۱۰ جلسه‌ای آنلاین و حضوری در استانبول، کلاس حضوری ۲۰ جلسه‌ای و مکالمه بیزینسی؛ ثبت‌نام از دایرکت."}</p>
          </Reveal>
          <div className="course-grid">{courses.filter((course) => course.featured).map((course, index) => <Reveal key={course.slug} delay={index * .09}><CourseCard course={course} /></Reveal>)}</div>
          <Reveal className="section-action"><Link className="btn btn-outline" href="/courses">{isTr ? "Diğer Kursları Gör" : "مشاهده دیگر دوره‌ها"} <DirChevron size={17} /></Link></Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">{isTr ? "Ücretsiz Araçlar & Akıllı Hizmetler" : "ابزارهای رایگان و امکانات هوشمند"}</span>
            <h2>{isTr ? "Yapay Zekâ Koçu, Seviye Testi ve Ücretsiz Dersler" : "مربی هوشمند ترکی، تعیین سطح و جلسات رایگان"}</h2>
            <p>{isTr ? "Kayıttan önce seviyeni ölç, Türkçe cümlelerini AI koçla test et veya ücretsiz derslere katıl." : "پیش از ثبت‌نام، سطحت را بسنج، جمله‌های ترکی‌ات را با مربی هوشمند اصلاح کن یا از جلسات رایگان استفاده کن."}</p>
          </Reveal>
          <div className="values-grid">
            <Reveal className="value-card eco-card">
              <span className="eco-icon"><BrainCircuit size={26} /></span>
              <h3>{isTr ? "AI Türkçe Pratik Koçu" : "دستیار هوشمند تمرین ترکی"}</h3>
              <p>{isTr ? "Türkçe cümlelerini yaz, yaygın hataları (var kullanımı, yazım) anında düzelt ve konuşma pratiği yap." : "جمله‌های ترکی‌ات را بنویس، اشتباه‌های رایج را همان لحظه اصلاح کن و برای مکالمه بازخورد بگیر."}</p>
              <Link href="/service/ai" className="text-link">{isTr ? "Şimdi Dene" : "امتحان مربی هوشمند"} <DirArrow size={15} /></Link>
            </Reveal>
            <Reveal className="value-card eco-card" delay={.08}>
              <span className="eco-icon"><Target size={26} /></span>
              <h3>{isTr ? "Ücretsiz Seviye Testi" : "آزمون تعیین سطح رایگان"}</h3>
              <p>{isTr ? "5 dakikada 10 soruyla İstanbul Türkçesi seviyeni (A1–C1) öğren ve sana uygun kursu gör." : "در ۵ دقیقه با ۱۰ سؤال از محتوای ریلزها سطحت را بسنج و دوره مناسب خودت را بشناس."}</p>
              <Link href="/placement-test" className="text-link">{isTr ? "Testi Başlat" : "شروع تعیین سطح"} <DirArrow size={15} /></Link>
            </Reveal>
            <Reveal className="value-card eco-card" delay={.16}>
              <span className="eco-icon"><PlayCircle size={26} /></span>
              <h3>{isTr ? "Ücretsiz Dersler & Paketler" : "جلسات رایگان و پکیج‌ها"}</h3>
              <p>{isTr ? "Konuşma, iş Türkçesi ve TÖMER ücretsiz örnek derslerine ve avantajlı paketlere göz at." : "نمونه‌جلسات رایگان مکالمه، ترکی بیزینسی، تومر و پکیج‌های آموزشی نازنین را ببین."}</p>
              <Link href="/free-sessions" className="text-link">{isTr ? "Ücretsiz Derslere Git" : "مشاهده جلسات رایگان"} <DirArrow size={15} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">{isTr ? "Nazanin Metodu" : "متد نازنین"}</span>
            <h2>{isTr ? "Eğlenceli Videolar ve Gerçek Cümlelerle İstanbul Türkçesi" : "ترکی استانبولی، با ویدیو فان و جمله‌های واقعی"}</h2>
            <p>{isTr ? "Sayfadaki 290 gönderi ve Reels'te gördüğün pratik yöntem" : "همان روشی که در ۲۹۰ پست و ریلز پیج می‌بینی"}</p>
          </Reveal>
          <div className="learning-grid">
            <Reveal className="learning-card wide">
              <div className="learning-copy">
                <span className="learning-number">{isTr ? "01" : "۰۱"}</span>
                <h3>{isTr ? "5 Kelime, 5 Cümle — Her Reels Bir Ders" : "پنج لغت، پنج جمله؛ هر ریلز یک درس"}</h3>
                <p>{isTr ? "Nazanin'in sabit eğitim formatı: anlaşılır telaffuz ve gerçek örneklerle 5 kelime veya 5 günlük cümle; vücut bölümlerinden alışverişe kadar." : "قالب ثابت آموزش نازنین: پنج لغت یا پنج جمله کاربردی با تلفظ فارسی‌نویسی‌شده و مثال واقعی، از اعضای بدن تا جمله‌های خرید."}</p>
              </div>
              <img src="/sections/method-daily-reels.jpg" alt={isTr ? "Her Reels bir günlük ders" : "پنج لغت و پنج جمله در هر ریلز"} width={800} height={450} loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="learning-card half" delay={.08}>
              <img src="/sections/method-online-istanbul.jpg" alt={isTr ? "Online ve İstanbul'da yüz yüze" : "آنلاین از هرجا، حضوری در استانبول"} width={800} height={450} loading="lazy" decoding="async" />
              <div className="learning-copy">
                <span className="learning-number">{isTr ? "02" : "۰۲"}</span>
                <h3>{isTr ? "Her Yerden Online, İstanbul'da Yüz Yüze" : "آنلاین از هرجا، حضوری در استانبول"}</h3>
                <p>{isTr ? "10 derslik konuşma kursu hem online hem İstanbul'da yüz yüze verilir; 20 derslik yüz yüze sınıf ise sınırlı kontenjanlıdır." : "دوره مکالمه ۱۰ جلسه‌ای هم آنلاین برگزار می‌شود، هم حضوری در استانبول؛ کلاس حضوری ۲۰ جلسه‌ای هم با ظرفیت محدود است."}</p>
              </div>
            </Reveal>
            <Reveal className="learning-card half" delay={.12}>
              <div className="learning-copy">
                <span className="learning-number">{isTr ? "03" : "۰۳"}</span>
                <h3>{isTr ? "Türkiye'de Gerçek Yaşam İçin Konuşma" : "مکالمه برای زندگی واقعی در ترکیه"}</h3>
                <p>{isTr ? "Alışveriş, eczane, doktor, aile, sağlıklı yaşam ve iş ortamı; İstanbul'da o gün hemen işine yarayacak doğal cümleler." : "خرید، داروخانه، پزشک، خانواده، سبک زندگی و محیط کار؛ جمله‌هایی که همان روز در استانبول به کارت می‌آید."}</p>
              </div>
              <img src="/sections/method-real-life.jpg" alt={isTr ? "İstanbul günlük yaşam Türkçesi" : "مکالمه برای زندگی واقعی در ترکیه"} width={800} height={450} loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="learning-card wide">
              <img src="/courses/turkish-inperson-20.jpg" alt={isTr ? "TÖMER ve TTC sertifikalı eğitmen" : "مدرس دارای مدارک تومر و TTC"} width={800} height={450} loading="lazy" decoding="async" />
              <div className="learning-copy">
                <span className="learning-number">{isTr ? "04" : "۰۴"}</span>
                <h3>{isTr ? "TÖMER ve TTC Sertifikalı Eğitmen" : "مدرس دارای مدارک تومر و TTC"}</h3>
                <p>{isTr ? "Nazanin Türkçeyi günde 2–3 saat düzenli pratikle 4–6 ayda öğrendi ve şimdi aynı pratik yolu öğrencileriyle paylaşıyor." : "نازنین خودش ترکی استانبولی را در ۴ تا ۶ ماه با روزی ۲ تا ۳ ساعت تمرین یاد گرفته و حالا همان مسیر عملی را آموزش می‌دهد."}</p>
              </div>
            </Reveal>
            <Reveal className="learning-card wide">
              <div className="learning-copy">
                <span className="learning-number">{isTr ? "05" : "۰۵"}</span>
                <h3>{isTr ? "Shadowing Tekniği ve Yaygın Hata Düzeltmeleri" : "تکنیک Shadowing و اصلاح اشتباه‌ها"}</h3>
                <p>{isTr ? "Akıcılık için özel Shadowing öne çıkanları, B1 çeviri meydan okuması ve yorumlarda sık yapılan hataların düzeltilmesi (ör. Benim adım Ali)." : "هایلایت اختصاصی shadowing برای روانی، چالش ترجمه B1 و اصلاح اشتباه‌های رایج در کامنت‌ها؛ مثل var اضافه در Benim adım Ali."}</p>
              </div>
              <img src="/sections/method-shadowing.jpg" alt={isTr ? "Shadowing tekniği pratiği" : "تکنیک Shadowing و اصلاح اشتباه‌ها"} width={800} height={450} loading="lazy" decoding="async" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="home-reviews">
        <div className="container reviews-layout">
          <Reveal className="reviews-intro">
            <span className="eyebrow">{isTr ? "Sayfanın Reels Derslerinden" : "از ریلزهای پیج"}</span>
            <h2>{isTr ? "Bugün Öğreneceğin Günlük Cümleler" : "جمله‌هایی که همین امروز یاد می‌گیری"}</h2>
            <p>{isTr ? "Nazanin'in günlük derslerinden örnekler; her cümle gerçek kullanım durumu ile birlikte." : "نمونه‌ای از آموزش‌های روزانه نازنین؛ هر جمله با ترجمه و موقعیت واقعی استفاده."}</p>
            <Link href="/blog" className="text-link">{isTr ? "Tüm Reels Dersleri" : "همه آموزش‌های ریلز"} <DirArrow size={17} /></Link>
          </Reveal>
          <Reveal delay={.12}><ReviewsSlider /></Reveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">{isTr ? "Nasıl Başlarım?" : "چطور شروع کنم؟"}</span>
            <h2>{isTr ? "Nazanin ile 5 Adımda Türkçe Öğrenmeye Başla" : "شروع یادگیری ترکی با نازنین در ۵ قدم"}</h2>
            <p>{isTr ? "Kırmızı öne çıkanlardan konuşma sınıfına" : "از هایلایت قرمز تا کلاس مکالمه"}</p>
          </Reveal>
          <div className="steps-grid">{steps.map((step, index) => <Reveal className="step-card" key={step.title} delay={index * .07}><h3>{step.title}</h3><p>{step.text}</p></Reveal>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">{isTr ? "Eğitmenin" : "مدرس تو"}</span>
            <h2>{isTr ? "Ben Nazanin | İstanbul Türkçesi Eğitimi" : "نازنین هستم | آموزش زبان ترکی استانبولی"}</h2>
            <p>{isTr ? "TÖMER ve TTC sertifikalı; Türkiye'de gerçek yaşam için eğlenceli videolar, pratik cümleler ve konuşma eğitimi." : "دارای مدارک تومر (TÖMER) و TTC؛ آموزش با ویدیو فان، جمله‌های کاربردی و مکالمه واقعی برای زندگی در ترکیه."}</p>
          </Reveal>
          <div className="teacher-grid">{teachers.map((teacher, index) => <Reveal key={teacher.name} delay={index * .08}><article className="teacher-card"><div className="teacher-image"><img src={teacher.image} alt={teacher.name} width={320} height={326} loading="lazy" decoding="async" /></div><div className="teacher-info"><h3>{teacher.name}</h3><p>{teacher.degree}</p><span><UsersRound size={14} />{teacher.experience}</span></div></article></Reveal>)}</div>
        </div>
      </section>

      <section className="section business-section">
        <div className="container business-grid">
          <Reveal className="business-copy">
            <span className="eyebrow" style={{ color: "var(--lime)" }}>{isTr ? "İş ve Kariyer İçin Türkçe" : "ترکی برای کار و بیزینس"}</span>
            <h2>{isTr ? "İş Dünyası İçin İstanbul Türkçesi" : "مکالمه بیزینسی ترکی استانبولی"}</h2>
            <p>{isTr ? "Nazanin'in kursları iş toplantıları ve profesyonel diyalogları kapsar; Türkiye'de çalışma, kariyer ve iş hayatı için tasarlandı." : "دوره‌های نازنین مکالمه‌های بیزینسی و گفت‌وگوهای کاربردی را پوشش می‌دهند؛ برای کار، مهاجرت کاری و زندگی حرفه‌ای در ترکیه."}</p>
            <ul className="business-list">
              <li><Check size={17} />{isTr ? "Pratik iş konuşmaları ve diyalog" : "مکالمه بیزینسی و دیالوگ عملی"}</li>
              <li><Check size={17} />{isTr ? "Online ve İstanbul'da yüz yüze" : "آنلاین و حضوری در استانبول"}</li>
              <li><Check size={17} />{isTr ? "Instagram DM ile kolay kayıt" : "ثبت‌نام از دایرکت اینستاگرام"}</li>
            </ul>
            <Link href="/lingano-business" className="btn btn-light">{isTr ? "İş Türkçesini İncele" : "مشاهده ترکی بیزینسی"} <DirArrow size={17} /></Link>
          </Reveal>
          <Reveal className="business-panel" delay={.12}>
            <h3>{isTr ? "İş Türkçesi Konu Başlıklarından Bazıları" : "برخی از موضوع‌های مکالمه بیزینسی"}</h3>
            <div className="partner-grid">
              <div className="partner"><span className="partner-icon" aria-hidden="true"><Briefcase size={20} /></span><span>{isTr ? "İş İletişimi" : "مکالمه کاری"}</span><small>Business</small></div>
              <div className="partner"><span className="partner-icon" aria-hidden="true"><Coffee size={20} /></span><span>{isTr ? "İstanbul Yaşamı" : "زندگی در استانبول"}</span><small>Daily Life</small></div>
              <div className="partner"><span className="partner-icon" aria-hidden="true"><Plane size={20} /></span><span>{isTr ? "Seyahat & Göç" : "سفر و مهاجرت"}</span><small>Travel</small></div>
            </div>
            <div style={{ marginTop: 25, paddingTop: 22, borderTop: "1px solid rgba(255,255,255,.1)", display: "flex", gap: 12, alignItems: "center" }}>
              <Globe2 color="var(--lime)" />
              <p style={{ margin: 0, color: "#d2c8e2", fontSize: 11, lineHeight: 2 }}>{isTr ? "Günlük Reels serisinden konuşma sınıflarına kadar Nazanin ile İstanbul Türkçesi öğrenme yolculuğu." : "از سری روزانه ریلزها و هایلایت‌های آموزشی تا کلاس مکالمه؛ مسیر یادگیری ترکی استانبولی با نازنین."}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">{isTr ? "Nazanin'in Sayfa Dersleri" : "آموزش‌های پیج نازنین"}</span>
            <h2>{isTr ? "Reels Türkçe Dersleri" : "آموزش‌های ریلز نازنین"}</h2>
            <p>{isTr ? "Vücut bölümleri, aile, alışveriş, eczane ve günlük deyimler — doğrudan sayfa içeriklerinden" : "اعضای بدن، خانواده، خرید، داروخانه و اصطلاحات روزمره؛ مستقیم از محتوای پیج"}</p>
          </Reveal>
          <div className="blog-grid">
            {posts.slice(0, 2).map((post, index) => (
              <Reveal key={post.slug} delay={index * .1}>
                <Link href={`/blog/${post.categorySlug}/${post.slug}`} className="blog-card">
                  <div className="blog-card-image"><img src={post.image} alt={post.title} loading="lazy" decoding="async" /></div>
                  <div className="blog-card-body">
                    <span className="blog-category">{post.category}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="blog-meta">
                      <span>{post.date}</span>
                      <span><Clock3 size={12} style={{ display: "inline" }} /> {post.readTime}</span>
                      <span className="text-link" style={{ marginInlineStart: "auto" }}>{isTr ? "Yazıyı Oku" : "خواندن مقاله"} <DirChevron size={13} /></span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="section-action"><Link href="/blog" className="btn btn-outline">{isTr ? "Tüm Eğitimleri Gör" : "مشاهده همه آموزش‌ها"} <DirChevron size={16} /></Link></div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <Reveal className="comprehensive">
            <img src={media.comprehensive} alt={isTr ? "İstanbul Türkçesi Konuşma Kursu" : "دوره مکالمه ترکی استانبولی"} loading="lazy" decoding="async" />
            <div>
              <span className="eyebrow">{isTr ? "Öne Çıkan Kurs" : "دوره شاخص"}</span>
              <h2>{isTr ? "10 Derste İstanbul Türkçesi Konuşma" : "مکالمه ترکی استانبولی در ۱۰ جلسه"}</h2>
              <p className="lead">{isTr ? "Nazanin'in konuşma kursu — online ve İstanbul'da yüz yüze; Türkiye'de akıcı ve doğal konuşmak isteyenler için." : "دوره مکالمه نازنین، آنلاین و حضوری در استانبول؛ برای کسانی که می‌خواهند در ترکیه روان و واقعی صحبت کنند."}</p>
              <div className="feature-checks">
                <div className="feature-check"><span className="feature-check-icon" aria-hidden="true"><MessageCircle size={18} /></span><span>{isTr ? "Gerçek günlük ve iş diyalogları" : "گفت‌وگوی واقعی روزمره و بیزینسی"}</span></div>
                <div className="feature-check"><span className="feature-check-icon" aria-hidden="true"><Globe2 size={18} /></span><span>{isTr ? "Her yerden online veya İstanbul yüz yüze" : "آنلاین از هرجا یا حضوری در استانبول"}</span></div>
                <div className="feature-check"><span className="feature-check-icon" aria-hidden="true"><CheckCircle2 size={18} /></span><span>{isTr ? "Öğrencilerin yaygın hatalarını düzeltme" : "اصلاح اشتباه‌های رایج زبان‌آموزها"}</span></div>
                <div className="feature-check"><span className="feature-check-icon" aria-hidden="true"><Award size={18} /></span><span>{isTr ? "TÖMER ve TTC sertifikalı eğitmen" : "مدرس دارای مدارک تومر و TTC"}</span></div>
              </div>
              <Link href="/courses/turkish-conversation-10" className="btn btn-primary" style={{ marginTop: 27 }}>{isTr ? "Konuşma Kursunu İncele" : "مشاهده دوره مکالمه"} <DirArrow size={17} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="consulting-section-id">
        <div className="container">
          <Reveal className="consultation-box">
            <div className="consultation-copy">
              <h2>{isTr ? "Ders Kayıtları ⬅️ DM" : "ثبت‌نام کلاس‌ها ⬅️ دایرکت"}</h2>
              <p>{isTr ? "Online ve yüz yüze konuşma derslerine kayıt için Instagram @turkish_nazaniin hesabına DM gönderin veya danışmanlık formunu doldurun. Kırmızı öne çıkanlara mutlaka göz at 🛑" : "برای ثبت‌نام کلاس مکالمه و حضوری، در اینستاگرام @turkish_nazaniin دایرکت بدهید؛ یا فرم را پر کنید تا برای مشاوره تماس بگیریم. هایلایت قرمز رو حتما چک کن 🛑"}</p>
              <ConsultationForm dark source="home-consultation" />
            </div>
            <img className="consultation-image" src={media.consultant} alt={isTr ? "Nazanin, Türkçe Eğitmeni" : "نازنین، مدرس ترکی استانبولی"} loading="lazy" decoding="async" />
          </Reveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container faq-layout">
          <Reveal className="faq-intro">
            <span className="eyebrow">{isTr ? "Sıkça Sorulan Sorular" : "سؤالات متداول"}</span>
            <h2>{isTr ? "Merak Ettiklerinizin Yanıtları" : "پاسخ به سوالات متداول شما"}</h2>
            <p>{isTr ? "Aradığın cevap burada olabilir!" : "شاید جواب سؤالتان اینجا باشه!"}</p>
            <img src={media.faq} alt={isTr ? "Sıkça sorulan sorular" : "پاسخ به سوالات متداول شما"} loading="lazy" decoding="async" />
          </Reveal>
          <Reveal delay={.1}><FaqAccordion /></Reveal>
        </div>
      </section>
    </main>
  );
}
