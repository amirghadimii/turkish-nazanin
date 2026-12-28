import Link from "next/link";
import { media, img } from "@/lib/data";
import { ConsultationForm } from "./consultation-form";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" prefetch={false}><img src={media.logo} alt="نازنین، مدرس ترکی استانبولی" width={72} height={72} loading="lazy" decoding="async" style={{ borderRadius: "50%", width: 72, height: 72, objectFit: "cover" }} /></Link>
            <h3>نازنین هستم | آموزش زبان ترکی استانبولی</h3>
            <p>🔔 میخوای زبان ترکی رو یاد بگیری؟ اینجا ترکیو با ویدیو فان یادبگیر 👀 🛑 هایلایت قرمز رو حتما چک کن 🇹🇷 دارای مدارک تومر و TTC — ثبت نام کلاسها ⬅️ دایرکت</p>
            <div className="app-download"><img src={media.appLogo} alt="" loading="lazy" decoding="async" /><div>@turkish_nazaniin — ۲۹۰ پست، ۱۰٫۲ هزار فالوئر</div><Link href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer">اینستاگرام</Link></div>
            <div className="socials">
              <a href="https://www.instagram.com/turkish_nazaniin/" target="_blank" rel="noreferrer" aria-label="اینستاگرام"><img src={img("2025/04/Instagram-Iconly-Pro.svg")} alt="" loading="lazy" decoding="async" /></a>
              <a href="https://www.youtube.com/@lingano_academy" target="_blank" rel="noreferrer" aria-label="یوتیوب"><img src={img("2025/04/Youtube-Iconly-Pro.png")} alt="" loading="lazy" decoding="async" /></a>
              <a href="https://t.me/Lingano_com" target="_blank" rel="noreferrer" aria-label="تلگرام"><img src={img("2025/04/Telegram-Iconly-Pro.png")} alt="" loading="lazy" decoding="async" /></a>
              <a href="https://www.linkedin.com/company/lingano/" target="_blank" rel="noreferrer" aria-label="لینکدین"><img src={img("2025/04/Instagram-Iconly-Pro.png")} alt="" loading="lazy" decoding="async" /></a>
            </div>
          </div>
          <div className="footer-col"><h3>آموزش‌ها</h3><ul className="footer-links">
            <li><Link href="/blog" prefetch={false}>آموزش‌های ریلز</Link></li><li><Link href="/courses/turkish-conversation-10" prefetch={false}>مکالمه ۱۰ جلسه‌ای</Link></li><li><Link href="/courses/turkish-inperson-20" prefetch={false}>کلاس حضوری ۲۰ جلسه‌ای</Link></li><li><Link href="/#home-reviews" prefetch={false}>جمله‌های کاربردی</Link></li><li><Link href="/faq" prefetch={false}>سوالات متداول</Link></li><li><Link href="/terms-conditions" prefetch={false}>قوانین و مقررات</Link></li>
          </ul></div>
          <div className="footer-col"><h3>دسترسی سریع</h3><ul className="footer-links">
            <li><Link href="/courses/turkish-business" prefetch={false}>ترکی بیزینسی</Link></li><li><Link href="/courses/turkish-daily-life" prefetch={false}>ترکی سفر و زندگی در استانبول</Link></li><li><Link href="/placement-test" prefetch={false}>تعیین سطح رایگان</Link></li><li><Link href="/free-sessions" prefetch={false}>جلسات رایگان</Link></li><li><Link href="/authors" prefetch={false}>درباره نازنین</Link></li><li><Link href="/about-us" prefetch={false}>داستان نازنین</Link></li><li><Link href="/contact-us" prefetch={false}>تماس و دایرکت</Link></li><li><Link href="/application" prefetch={false}>پیج اینستاگرام</Link></li>
          </ul></div>
          <div className="footer-contact"><h3>ثبت‌نام کلاس‌ها از دایرکت</h3><p>برای ثبت‌نام کلاس مکالمه آنلاین و حضوری استانبول، در اینستاگرام @turkish_nazaniin دایرکت بدهید؛ یا فرم زیر را پر کنید تا برای مشاوره تماس بگیریم.</p><ConsultationForm footer source="footer" /></div>
        </div>
        <div className="footer-bottom"><span>© تمامی حقوق برای «ترکی با نازنین» (@turkish_nazaniin) محفوظ است.</span><div className="footer-bottom-links"><Link href="/privacy" prefetch={false}>حریم خصوصی</Link><Link href="/terms-conditions" prefetch={false}>قوانین و مقررات</Link><Link href="/contact-us" prefetch={false}>پشتیبانی</Link></div></div>
      </div>
    </footer>
  );
}
