import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Award, Check, ChevronLeft, Compass, Globe2, HeartHandshake, Sparkles, Target, Zap } from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { Reveal } from "@/components/reveal";
import { courses } from "@/lib/data";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "درباره نازنین، مدرس ترکی استانبولی", description: "داستان، ماموریت، چشم‌انداز و ارزش‌های آموزش ترکی استانبولی با نازنین." };
const values = [
  { faTitle: "کیفیت کم‌نقص", trTitle: "Yüksek Kalite", faText: "محتوای آموزشی معتبر، ساختار حرفه‌ای، و تجربه کاربری عالی.", trText: "Güvenilir eğitim içeriği, profesyonel yapı ve akıcı öğrenme deneyimi.", Icon: Award },
  { faTitle: "تجربه انسانی و همدلانه", trTitle: "Samimi & Destekleyici Yaklaşım", faText: "رابطه‌ای صمیمی و پشتیبان با زبان‌آموزان، شبیه یک استاد همراه.", trText: "Öğrencilerle sıcak, destekleyici ve rehberlik odaklı bir iletişim.", Icon: HeartHandshake },
  { faTitle: "نوآوری پیوسته", trTitle: "Sürekli Yenilik", faText: "استفاده از متدهای نوین و ویدیوهای کوتاه برای شخصی‌سازی مسیر یادگیری.", trText: "Eğlenceli kısa videolar ve modern yöntemlerle kalıcı öğrenme.", Icon: Sparkles },
  { faTitle: "یادگیری هدف‌محور", trTitle: "Hedef Odaklı Eğitim", faText: "تمرکز بر نتایج واقعی مانند قبولی در آزمون‌ها، بهبود مکالمه و موفقیت شغلی.", trText: "Sınav başarısı, doğal konuşma ve kariyer gelişimine odaklanan pratik dersler.", Icon: Target },
  { faTitle: "دسترسی بدون مرز", trTitle: "Sınırsız Erişim", faText: "امکان یادگیری برای تمام زبان‌آموزان، بدون محدودیت مکانی و زمانی.", trText: "Dünyanın her yerinden online veya İstanbul'da yüz yüze katılım imkânı.", Icon: Globe2 },
];
export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link href="/"><T fa="خانه" tr="Ana Sayfa" /></Link><ChevronLeft size={13} className="dir-flip" /><span><T fa="درباره نازنین" tr="Hakkımda" /></span></div>
          <h1><T fa="ترکی با نازنین، مسیر یادگیری هوشمند و کاربردی زبان" tr="Nazanin ile Türkçe — Akıllı ve Pratik Öğrenme Yolu" /></h1>
          <p><T fa="ترکی با نازنین با بهره‌گیری از متدهای عملی، ویدیوهای فان و محتوای واقعی، زبان‌آموزی را به تجربه‌ای لذت‌بخش و مؤثر تبدیل کرده است." tr="Eğlenceli videolar, gerçek günlük cümleler ve pratik yöntemlerle İstanbul Türkçesini keyifli ve etkili şekilde öğrenin." /></p>
        </div>
      </section>
      <section className="section">
        <div className="container story-grid">
          <Reveal><img src="/sections/method-online-istanbul.jpg" alt="آکادمی زبان ترکی با نازنین" width={800} height={450} loading="lazy" decoding="async" /></Reveal>
          <Reveal className="story-copy" delay={.1}>
            <span className="eyebrow"><T fa="داستان ما" tr="Hikayemiz" /></span>
            <h2><T fa="زبان، دریچه‌ای برای رشد و فرصت‌های تازه" tr="Dil, Yeni Fırsatlara Açılan Bir Kapıdır" /></h2>
            <p><T fa="ما در ترکی با نازنین باور داریم که زبان، دریچه‌ای برای رشد فردی و پیشرفت حرفه‌ای است. این باور را با ترکیب دانایی و خلاقیت، در قالب تجربه‌ای نوین ارائه می‌دهیم." tr="Nazanin ile Türkçe'de dilin hem kişisel gelişim hem de Türkiye'de yeni fırsatlar için en güçlü anahtar olduğuna inanıyoruz." /></p>
            <p><T fa="نازنین با مدارک تومر و TTC و تجربه شخصی یادگیری سریع ترکی استانبولی، مسیر عملی مکالمه واقعی را به زبان‌آموزان آموزش می‌دهد." tr="TÖMER ve TTC sertifikalı eğitmen Nazanin, kendi hızlı öğrenme deneyimini pratik konuşma odaklı derslerle paylaşıyor." /></p>
          </Reveal>
        </div>
      </section>
      <section className="section section-soft" style={{ paddingTop: 65, paddingBottom: 65 }}>
        <div className="container learning-grid">
          <Reveal className="value-card"><span className="eco-icon"><Zap size={24} /></span><h3><T fa="ماموریت ما" tr="Misyonumuz" /></h3><p><T fa="تبدیل فرآیند یادگیری ترکی استانبولی به تجربه‌ای الهام‌بخش، کاربردی و دسترس‌پذیر برای همه." tr="İstanbul Türkçesini öğrenme sürecini herkes için keyifli, pratik ve ulaşılabilir hâle getirmek." /></p></Reveal>
          <Reveal className="value-card" delay={.1}><span className="eco-icon"><Compass size={24} /></span><h3><T fa="چشم‌انداز ما" tr="Vizyonumuz" /></h3><p><T fa="کمک به زبان‌آموزان برای صحبت کردن روان و با اعتمادبه‌نفس در سفر، زندگی و کار در ترکیه." tr="Öğrencilerin Türkiye'de seyahat, günlük yaşam ve iş hayatında özgüvenle ve akıcı şekilde konuşmasını sağlamak." /></p></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal className="section-heading"><span className="eyebrow"><T fa="آنچه به آن باور داریم" tr="Değerlerimiz" /></span><h2><T fa="ارزش‌های ما" tr="Temel İlkelerimiz" /></h2></Reveal>
          <div className="values-grid">{values.map((value, index) => <Reveal key={value.faTitle} delay={index * .07}><article className="value-card" style={{ height: "100%" }}><span className="eco-icon"><value.Icon size={24} /></span><h3><T fa={value.faTitle} tr={value.trTitle} /></h3><p><T fa={value.faText} tr={value.trText} /></p></article></Reveal>)}</div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container story-grid">
          <Reveal className="story-copy">
            <span className="eyebrow"><T fa="چرا ترکی با نازنین؟" tr="Neden Nazanin ile Türkçe?" /></span>
            <h2><T fa="ترکی با نازنین فقط یک کلاس نیست؛ یک مسیر واقعی مکالمه است." tr="Sadece bir kurs değil; gerçek konuşma deneyimi." /></h2>
            <ul className="check-list">
              <li><Check /><span><strong><T fa="آموزش مدرن و کاربردی:" tr="Modern ve Pratik Metot:" /></strong> <T fa="یادگیری با ویدیوهای فان، Shadowing و جمله‌های واقعی." tr="Eğlenceli videolar, Shadowing tekniği ve günlük ifadelerle kalıcı öğrenme." /></span></li>
              <li><Check /><span><strong><T fa="یادگیری متناسب با هدف:" tr="Hedefe Uygun Plan:" /></strong> <T fa="از سفر و زندگی در استانبول تا مکالمه بیزینسی." tr="Seyahat ve İstanbul yaşamından iş Türkçesine kadar özel içerikler." /></span></li>
              <li><Check /><span><strong><T fa="آنلاین و حضوری:" tr="Online & Yüz Yüze:" /></strong> <T fa="امکان شرکت در کلاس‌های آنلاین یا حضوری در استانبول." tr="Dünyanın her yerinden online ya da İstanbul'da yüz yüze sınıflar." /></span></li>
              <li><Check /><span><strong><T fa="پشتیبانی واقعی:" tr="Gerçek Rehberlik:" /></strong> <T fa="اصلاح اشتباه‌های رایج و همراهی مستقیم مدرس." tr="Yaygın hataların düzeltilmesi ve eğitmenden doğrudan geri bildirim." /></span></li>
            </ul>
            <Link href="/courses" className="btn btn-primary" style={{ marginTop: 25 }}><T fa="شروع یادگیری" tr="Öğrenmeye Başla" /> <ArrowLeft size={16} className="dir-flip" /></Link>
          </Reveal>
          <Reveal delay={.1}><img src="/courses/turkish-inperson-20.jpg" alt="چرا ترکی با نازنین" width={800} height={450} loading="lazy" decoding="async" /></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading"><h2><T fa="دوره‌های آموزشی ترکی با نازنین" tr="Nazanin ile Türkçe Kursları" /></h2><p><T fa="مسیر یادگیری متناسب با هدف خود را انتخاب کنید." tr="Hedefinize en uygun eğitim yolunu seçin." /></p></div>
          <div className="course-grid">{courses.slice(0, 3).map((course) => <CourseCard course={course} key={course.slug} />)}</div>
        </div>
      </section>
    </main>
  );
}
