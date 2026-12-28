import Link from "next/link";
import { ArrowLeft, BookOpen, BrainCircuit, Check, ChevronLeft, CirclePlay, Clock3, Globe2, GraduationCap, Headphones, Sparkles, UsersRound } from "lucide-react";
import { courses, formatPrice, img, media, newsLogos, posts, reviews, teachers } from "@/lib/data";
import { CourseCard } from "@/components/course-card";
import { ConsultationForm } from "@/components/consultation-form";
import { FaqAccordion, HeroVideo, ReviewsSlider } from "@/components/home-interactions";
import { Reveal } from "@/components/reveal";

const steps = [
  { title: "هایلایت قرمز رو چک کن", text: "قبل از هر چیز هایلایت قرمز پیج @turkish_nazaniin را ببین؛ همان‌طور که خود نازنین در بیو گفته است." },
  { title: "از ریلزهای روزانه شروع کن", text: "سری روزانه آموزش ترکی از روز ۱ در پیج است؛ هر روز پنج لغت یا پنج جمله کاربردی با تلفظ." },
  { title: "هایلایت‌ها را مرور کن", text: "«کلمات و اصطلاح»، «تکنیک shadowing»، «آموزشی» و «سوال و جواب» مسیر رایگان یادگیری توست." },
  { title: "برای کلاس دایرکت بده", text: "ثبت‌نام کلاس مکالمه ۱۰ جلسه‌ای آنلاین و حضوری استانبول و کلاس حضوری ۲۰ جلسه‌ای از دایرکت انجام می‌شود." },
  { title: "هر روز تمرین کن", text: "نازنین خودش ترکی را در ۴ تا ۶ ماه با روزی ۲ تا ۳ ساعت تمرین یاد گرفته؛ استمرار روزانه کلید روانی است." },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <img className="hero-pattern" src={media.heroPattern} alt="" aria-hidden="true" fetchPriority="low" decoding="async" />
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-badge"><Sparkles size={14} /> 🇹🇷 دارای مدارک تومر و TTC — @turkish_nazaniin</div>
              <h1>میخوای زبان ترکی رو یاد بگیری؟ <span>اینجا ترکیو با ویدیو فان یادبگیر 👀</span></h1>
              <p className="hero-subtitle">نازنین هستم، مدرس زبان ترکی استانبولی؛ مکالمه واقعی برای سفر، زندگی و کار در ترکیه — آنلاین و حضوری در استانبول.</p>
              <div className="hero-cta-row"><a className="btn btn-primary" href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer">ثبت‌نام کلاس‌ها از دایرکت <ArrowLeft size={18} /></a><Link className="btn btn-outline" href="/courses"><CirclePlay size={21} /> مشاهده دوره‌های آموزشی</Link></div>
              <div className="social-proof"><div className="avatars">{reviews.slice(0, 3).map((review) => <img src={review.image} alt="" key={review.name} width={39} height={39} loading="lazy" decoding="async" />)}</div><div><strong>۱۰٫۲ هزار</strong> فالوئر در اینستاگرام — ۲۹۰ پست آموزشی</div></div>
            </div>
            <div className="hero-visual"><HeroVideo /></div>
          </div>
          <div className="stats-wrap">
            <div className="stats">
              <div className="stat"><strong>۲۹۰</strong><span>پست و ریلز آموزشی در پیج</span></div>
              <div className="stat"><strong>۱۰٫۲ هزار</strong><span>فالوئر @turkish_nazaniin</span></div>
              <div className="stat"><strong>۱۰</strong><span>هایلایت آموزشی و روزمرگی</span></div>
              <div className="stat"><strong>تومر + TTC</strong><span>مدارک مدرس</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="news-strip" aria-label="هایلایت‌های پیج نازنین">
        <h2 className="news-title">هایلایت‌های پیج — 🛑 هایلایت قرمز رو حتما چک کن</h2>
        <div className="marquee"><div className="marquee-track">{[0, 1].map((set) => newsLogos.map((logo) => <a className="news-logo" href={logo.href} target="_blank" rel="noreferrer" key={`${set}-${logo.alt}`} aria-hidden={set === 1 || undefined} tabIndex={set === 1 ? -1 : undefined}><span style={{ fontWeight: 800, fontSize: 15, whiteSpace: "nowrap" }}>{logo.alt}</span></a>))}</div></div>
      </section>

      <section className="section courses-home" id="courses">
        <div className="container">
          <Reveal className="section-heading"><span className="eyebrow">یادگیری برای هر هدف</span><h2>کلاس‌های ترکی استانبولی نازنین</h2><p>مکالمه ۱۰ جلسه‌ای آنلاین و حضوری در استانبول، کلاس حضوری ۲۰ جلسه‌ای و مکالمه بیزینسی؛ ثبت‌نام از دایرکت.</p></Reveal>
          <div className="course-grid">{courses.filter((course) => course.featured).map((course, index) => <Reveal key={course.slug} delay={index * .09}><CourseCard course={course} /></Reveal>)}</div>
          <Reveal className="section-action"><Link className="btn btn-outline" href="/courses">مشاهده دیگر دوره‌ها <ChevronLeft size={17} /></Link></Reveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-heading"><span className="eyebrow">متد نازنین</span><h2>ترکی استانبولی، با ویدیو فان و جمله‌های واقعی</h2><p>همان روشی که در ۲۹۰ پست و ریلز پیج می‌بینی</p></Reveal>
          <div className="learning-grid">
            <Reveal className="learning-card wide"><div className="learning-copy"><span className="learning-number">۰۱</span><h3>پنج لغت، پنج جمله؛ هر ریلز یک درس</h3><p>قالب ثابت آموزش نازنین: پنج لغت یا پنج جمله کاربردی با تلفظ فارسی‌نویسی‌شده و مثال واقعی، از اعضای بدن تا جمله‌های خرید.</p></div><img src={img("2025/05/Image-Aspect-Ration-1.png")} alt="تجربه یادگیری هوشمند" loading="lazy" decoding="async" /></Reveal>
            <Reveal className="learning-card half" delay={.08}><img src={img("2025/05/Landing-3-11.jpg")} alt="یادگیری بدون مرز" loading="lazy" decoding="async" /><div className="learning-copy"><span className="learning-number">۰۲</span><h3>آنلاین از هرجا، حضوری در استانبول</h3><p>دوره مکالمه ۱۰ جلسه‌ای هم آنلاین برگزار می‌شود، هم حضوری در استانبول؛ کلاس حضوری ۲۰ جلسه‌ای هم با ظرفیت محدود است.</p></div></Reveal>
            <Reveal className="learning-card half" delay={.12}><div className="learning-copy"><span className="learning-number">۰۳</span><h3>مکالمه برای زندگی واقعی در ترکیه</h3><p>خرید، داروخانه، پزشک، خانواده، سبک زندگی و محیط کار؛ جمله‌هایی که همان روز در استانبول به کارت می‌آید.</p></div><img src={img("2025/05/Landing-3-12.jpg")} alt="یادگیری کاربردی زبان ترکی استانبولی" loading="lazy" decoding="async" /></Reveal>
            <Reveal className="learning-card wide"><img src={img("2025/01/Image-Aspect-Ration-1.png")} alt="منابع برتر آموزش زبان" loading="lazy" decoding="async" /><div className="learning-copy"><span className="learning-number">۰۴</span><h3>مدرس دارای مدارک تومر و TTC</h3><p>نازنین خودش ترکی استانبولی را در ۴ تا ۶ ماه با روزی ۲ تا ۳ ساعت تمرین یاد گرفته و حالا همان مسیر عملی را آموزش می‌دهد.</p></div></Reveal>
            <Reveal className="learning-card wide"><div className="learning-copy"><span className="learning-number">۰۵</span><h3>تکنیک Shadowing و اصلاح اشتباه‌ها</h3><p>هایلایت اختصاصی shadowing برای روانی، چالش ترجمه B1 و اصلاح اشتباه‌های رایج در کامنت‌ها؛ مثل var اضافه در Benim adım Ali.</p></div><img src={img("2025/05/Landing-3-10.jpg")} alt="جلسات ویدیویی ترکی با نازنین" loading="lazy" decoding="async" /></Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="home-reviews">
        <div className="container reviews-layout">
          <Reveal className="reviews-intro"><span className="eyebrow">از ریلزهای پیج</span><h2>جمله‌هایی که همین امروز یاد می‌گیری</h2><p>نمونه‌ای از آموزش‌های روزانه نازنین؛ هر جمله با ترجمه و موقعیت واقعی استفاده.</p><Link href="/blog" className="text-link">همه آموزش‌های ریلز <ArrowLeft size={17} /></Link></Reveal>
          <Reveal delay={.12}><ReviewsSlider /></Reveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-heading"><span className="eyebrow">چطور شروع کنم؟</span><h2>شروع یادگیری ترکی با نازنین در ۵ قدم</h2><p>از هایلایت قرمز تا کلاس مکالمه</p></Reveal>
          <div className="steps-grid">{steps.map((step, index) => <Reveal className="step-card" key={step.title} delay={index * .07}><h3>{step.title}</h3><p>{step.text}</p></Reveal>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-heading"><span className="eyebrow">مدرس تو</span><h2>نازنین هستم | آموزش زبان ترکی استانبولی</h2><p>دارای مدارک تومر (TÖMER) و TTC؛ آموزش با ویدیو فان، جمله‌های کاربردی و مکالمه واقعی برای زندگی در ترکیه.</p></Reveal>
          <div className="teacher-grid">{teachers.map((teacher, index) => <Reveal key={teacher.name} delay={index * .08}><article className="teacher-card"><div className="teacher-image"><img src={teacher.image} alt={teacher.name} loading="lazy" /></div><div className="teacher-info"><h3>{teacher.name}</h3><p>{teacher.degree}</p><span><UsersRound size={14} />{teacher.experience}</span></div></article></Reveal>)}</div>
        </div>
      </section>

      <section className="section business-section">
        <div className="container business-grid">
          <Reveal className="business-copy"><span className="eyebrow" style={{ color: "var(--lime)" }}>ترکی برای کار و بیزینس</span><h2>مکالمه بیزینسی ترکی استانبولی</h2><p>دوره‌های نازنین مکالمه‌های بیزینسی و گفت‌وگوهای کاربردی را پوشش می‌دهند؛ برای کار، مهاجرت کاری و زندگی حرفه‌ای در ترکیه.</p><ul className="business-list"><li><Check size={17} />مکالمه بیزینسی و دیالوگ عملی</li><li><Check size={17} />آنلاین و حضوری در استانبول</li><li><Check size={17} />ثبت‌نام از دایرکت اینستاگرام</li></ul><Link href="/lingano-business" className="btn btn-light">مشاهده ترکی بیزینسی <ArrowLeft size={17} /></Link></Reveal>
          <Reveal className="business-panel" delay={.12}><h3>برخی از موضوع‌های مکالمه بیزینسی</h3><div className="partner-grid"><div className="partner">مکالمه کاری<small>Business</small></div><div className="partner">زندگی در استانبول<small>Daily Life</small></div><div className="partner">سفر و مهاجرت<small>Travel</small></div></div><div style={{ marginTop: 25, paddingTop: 22, borderTop: "1px solid rgba(255,255,255,.1)", display: "flex", gap: 12, alignItems: "center" }}><Globe2 color="var(--lime)" /><p style={{ margin: 0, color: "#d2c8e2", fontSize: 11, lineHeight: 2 }}>از سری روزانه ریلزها و هایلایت‌های آموزشی تا کلاس مکالمه؛ مسیر یادگیری ترکی استانبولی با نازنین.</p></div></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-heading"><span className="eyebrow">آموزش‌های پیج نازنین</span><h2>آموزش‌های ریلز نازنین</h2><p>اعضای بدن، خانواده، خرید، داروخانه و اصطلاحات روزمره؛ مستقیم از محتوای پیج</p></Reveal>
          <div className="blog-grid">{posts.slice(0, 2).map((post, index) => <Reveal key={post.slug} delay={index * .1}><Link href={`/blog/${post.categorySlug}/${post.slug}`} className="blog-card"><div className="blog-card-image"><img src={post.image} alt={post.title} loading="lazy" decoding="async" /></div><div className="blog-card-body"><span className="blog-category">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><div className="blog-meta"><span>{post.date}</span><span><Clock3 size={12} style={{ display: "inline" }} /> {post.readTime}</span><span className="text-link" style={{ marginRight: "auto" }}>خواندن مقاله <ChevronLeft size={13} /></span></div></div></Link></Reveal>)}</div>
          <div className="section-action"><Link href="/blog" className="btn btn-outline">مشاهده همه آموزش‌ها <ChevronLeft size={16} /></Link></div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container"><Reveal className="comprehensive"><img src={media.comprehensive} alt="دوره مکالمه ترکی استانبولی" loading="lazy" decoding="async" /><div><span className="eyebrow">دوره شاخص</span><h2>مکالمه ترکی استانبولی در ۱۰ جلسه</h2><p className="lead">دوره مکالمه نازنین، آنلاین و حضوری در استانبول؛ برای کسانی که می‌خواهند در ترکیه روان و واقعی صحبت کنند.</p><div className="feature-checks"><div className="feature-check"><img src={img("2025/04/24-days-warranty-Iconly-Pro.svg")} alt="" loading="lazy" decoding="async" /><span>گفت‌وگوی واقعی روزمره و بیزینسی</span></div><div className="feature-check"><img src={img("2025/04/star-magic-glow-Iconly-Pro.svg")} alt="" loading="lazy" decoding="async" /><span>آنلاین از هرجا یا حضوری در استانبول</span></div><div className="feature-check"><img src={img("2025/04/Book-Iconly-Pro.svg")} alt="" loading="lazy" decoding="async" /><span>اصلاح اشتباه‌های رایج زبان‌آموزها</span></div><div className="feature-check"><img src={img("2025/04/star-magic-glow-Iconly-Pro-1.svg")} alt="" loading="lazy" decoding="async" /><span>مدرس دارای مدارک تومر و TTC</span></div></div><Link href="/courses/turkish-conversation-10" className="btn btn-primary" style={{ marginTop: 27 }}>مشاهده دوره مکالمه <ArrowLeft size={17} /></Link></div></Reveal></div>
      </section>

      <section className="section" id="consulting-section-id">
        <div className="container"><Reveal className="consultation-box"><div className="consultation-copy"><h2>ثبت‌نام کلاس‌ها ⬅️ دایرکت</h2><p>برای ثبت‌نام کلاس مکالمه و حضوری، در اینستاگرام @turkish_nazaniin دایرکت بدهید؛ یا فرم را پر کنید تا برای مشاوره تماس بگیریم. هایلایت قرمز رو حتما چک کن 🛑</p><ConsultationForm dark source="home-consultation" /></div><img className="consultation-image" src={media.consultant} alt="نازنین، مدرس ترکی استانبولی" loading="lazy" decoding="async" /></Reveal></div>
      </section>

      <section className="section section-soft">
        <div className="container faq-layout"><Reveal className="faq-intro"><span className="eyebrow">سؤالات متداول</span><h2>پاسخ به سوالات متداول شما</h2><p>شاید جواب سؤالتان اینجا باشه!</p><img src={media.faq} alt="پاسخ به سوالات متداول شما" loading="lazy" decoding="async" /></Reveal><Reveal delay={.1}><FaqAccordion /></Reveal></div>
      </section>
    </main>
  );
}
