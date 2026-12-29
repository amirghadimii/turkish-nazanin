// محتوای واقعی پیج @turkish_nazaniin — بیو، هایلایت‌ها و ۶۰ ریلز (2026-12-27)
// قیمت هیچ دوره‌ای در پیج اعلام نشده؛ price=0 یعنی «ثبت‌نام و استعلام از دایرکت».
export const SITE = "https://www.instagram.com/turkish_nazaniin";
export const INSTAGRAM = "https://www.instagram.com/turkish_nazaniin/";
const img = (path: string) => `https://lingano.com/wp-content/uploads/${path}`;
const asset = (path: string) => `https://lingano.com/wp-content/themes/lingano/assets/${path}`;

export const media = {
  logo: "/nazanin.jpg",
  heroPattern: "",
  cardPattern: "",
  heroPoster: "/nazanin.jpg",
  heroVideo: INSTAGRAM,
  play: "",
  landingLeft: "",
  landingRight: "",
  appLogo: "/nazanin.jpg",
  faq: "/courses/turkish-words-idioms.jpg",
  consultant: "/nazanin.jpg",
  comprehensive: "/courses/turkish-conversation-10.jpg",
  signature: "/nazanin.jpg",
};

export type Course = {
  slug: string; title: string; shortTitle: string; description: string; image: string;
  category: "مکالمه" | "حضوری" | "بیزینسی" | "مهارت‌های زبان";
  level: string; students: string; rating: number; oldPrice: number; price: number;
  sessions: number; hours: number; featured?: boolean;
};

const noPrice = { oldPrice: 0, price: 0, rating: 5, students: "ثبت‌نام از دایرکت" };

export const courses: Course[] = [
  { slug: "turkish-conversation-10", title: "دوره مکالمه ترکی استانبولی — ۱۰ جلسه آنلاین و حضوری در استانبول", shortTitle: "مکالمه ۱۰ جلسه‌ای", description: "دوره مکالمه‌ای که نازنین در پیج معرفی کرده: ۱۰ جلسه، هم آنلاین و هم حضوری در استانبول، با تمرکز روی گفت‌وگوی واقعی روزمره.", image: "/courses/turkish-conversation-10.jpg", category: "مکالمه", level: "همه سطح‌ها", sessions: 10, hours: 10, featured: true, ...noPrice },
  { slug: "turkish-inperson-20", title: "کلاس حضوری ترکی استانبولی — ۲۰ جلسه با ظرفیت محدود", shortTitle: "کلاس حضوری ۲۰ جلسه‌ای", description: "سری کلاس‌های حضوری نازنین: ۲۰ جلسه با ظرفیت محدود. برای رزرو و اطلاع از زمان و مکان، از دایرکت اینستاگرام پیام بدهید.", image: "/courses/turkish-inperson-20.jpg", category: "حضوری", level: "همه سطح‌ها", sessions: 20, hours: 20, featured: true, ...noPrice },
  { slug: "turkish-business", title: "مکالمه بیزینسی ترکی استانبولی", shortTitle: "ترکی بیزینسی", description: "دوره‌های نازنین مکالمه‌های بیزینسی و گفت‌وگوهای کاربردی محیط کار را پوشش می‌دهند؛ برای کار و زندگی حرفه‌ای در ترکیه.", image: "/courses/turkish-business.jpg", category: "بیزینسی", level: "متوسط به بالا", sessions: 10, hours: 10, featured: true, ...noPrice },
  { slug: "turkish-daily-life", title: "ترکی برای سفر و زندگی در استانبول", shortTitle: "ترکی سفر و زندگی", description: "عبارت‌های واقعی خرید، داروخانه، پزشک، رستوران و خیابان‌های استانبول؛ همان موقعیت‌هایی که در ریلزهای پیج آموزش داده می‌شود.", image: "/courses/turkish-daily-life.jpg", category: "مکالمه", level: "مبتدی تا متوسط", sessions: 10, hours: 10, ...noPrice },
  { slug: "turkish-words-idioms", title: "لغات و اصطلاحات روزمره ترکی استانبولی", shortTitle: "لغات و اصطلاحات", description: "هایلایت «کلمات و اصطلاح» پیج: پنج لغت و پنج جمله کاربردی در هر درس، با تلفظ و مثال واقعی.", image: "/courses/turkish-words-idioms.jpg", category: "مهارت‌های زبان", level: "همه سطح‌ها", sessions: 10, hours: 5, ...noPrice },
  { slug: "turkish-shadowing", title: "تکنیک Shadowing برای روان صحبت‌کردن", shortTitle: "تکنیک Shadowing", description: "هایلایت اختصاصی تکنیک shadowing در پیج نازنین؛ تمرین تقلید هم‌زمان برای تلفظ و روانی مکالمه.", image: "/courses/turkish-shadowing.jpg", category: "مهارت‌های زبان", level: "همه سطح‌ها", sessions: 10, hours: 5, ...noPrice },
  { slug: "turkish-daily-series", title: "سری روزانه آموزش ترکی — روز ۱ تا ۷ و ادامه", shortTitle: "سری روزانه ریلزها", description: "سری آموزشی روزانه پیج: هر روز یک موضوع کاربردی، از اعضای بدن و خانواده تا سبک زندگی سالم و جمله‌های خستگی.", image: "/courses/turkish-daily-series.jpg", category: "مهارت‌های زبان", level: "مبتدی", sessions: 7, hours: 2, ...noPrice },
  { slug: "turkish-b1-challenge", title: "چالش ترجمه سطح B1", shortTitle: "چالش B1", description: "اگر می‌توانی جمله‌های سطح B1 را به ترکی ترجمه کنی، یعنی حسابی در ترکی حرفه‌ای شده‌ای؛ تمرین تعاملی پیج با اصلاح نازنین در کامنت‌ها.", image: "/courses/turkish-b1-challenge.jpg", category: "مکالمه", level: "B1", sessions: 10, hours: 5, ...noPrice },
];

export const subscriptionPlans: Course[] = [
  { slug: "turkish-packages", title: "پکیج‌های آموزشی ترکی با نازنین", shortTitle: "پکیج‌های آموزشی", description: "پکیج‌های آموزشی پیج که در مناسبت‌ها با تخفیف عرضه می‌شوند. برای اطلاع از پکیج فعال و قیمت روز، دایرکت بدهید.", image: "/courses/turkish-words-idioms.jpg", category: "مکالمه", level: "همه سطح‌ها", sessions: 10, hours: 10, ...noPrice },
  { slug: "turkish-conversation-10-plan", title: "دوره مکالمه ۱۰ جلسه‌ای آنلاین و حضوری استانبول", shortTitle: "مکالمه ۱۰ جلسه‌ای", description: "همان دوره مکالمه معرفی‌شده در پیج: آنلاین برای هر جای دنیا، حضوری در استانبول.", image: "/courses/turkish-conversation-10.jpg", category: "مکالمه", level: "همه سطح‌ها", sessions: 10, hours: 10, ...noPrice },
];

export const getCourse = (slug: string) => [...courses, ...subscriptionPlans].find((course) => course.slug === slug);

export type BlogPost = { slug: string; category: string; categorySlug: string; title: string; excerpt: string; image: string; date: string; readTime: string };
export const posts: BlogPost[] = [
  { slug: "body-parts-turkish", category: "لغات", categorySlug: "vocabulary", title: "اعضای بدن به ترکی استانبولی؛ برای روزهای مریضی در ترکیه", excerpt: "baş یعنی سر، göz چشم، kulak گوش، dudak لب، kalp قلب و mide معده؛ جمله‌های لازم برای وقتی مریضی و باید به دکتر بگی کجات درد می‌کنه.", image: "/courses/turkish-words-idioms.jpg", date: "از ریلزهای پیج", readTime: "۳ دقیقه" },
  { slug: "healthy-lifestyle-turkish", category: "مکالمه", categorySlug: "speaking", title: "۶ جمله ترکی برای سبک زندگی سالم", excerpt: "Spor yapıyorum، Yürüyüş yapıyorum، Sağlıklı besleniyorum، Diyet yapıyorum، Erken yatıyorum و Bol su içiyorum؛ همین امروز یاد بگیر.", image: "/sections/method-online-istanbul.jpg", date: "از ریلزهای پیج", readTime: "۳ دقیقه" },
  { slug: "family-members-turkish", category: "لغات", categorySlug: "vocabulary", title: "اعضای خانواده به ترکی استانبولی", excerpt: "Anne مادر، Baba پدر، Kardeş خواهر و برادر، Abi برادر بزرگ‌تر، Abla خواهر بزرگ‌تر، Eş همسر و Çocuk بچه.", image: "/courses/turkish-inperson-20.jpg", date: "از ریلزهای پیج", readTime: "۳ دقیقه" },
  { slug: "shopping-turkish", category: "مکالمه", categorySlug: "speaking", title: "جمله‌های خرید در ترکیه؛ از Bakar mısınız تا Son fiyat ne؟", excerpt: "Şuna bakabilir miyim؟ Başka rengi var mı؟ Kart geçiyor mu؟ جمله‌هایی که توی مغازه‌های استانبول کارت رو راه می‌اندازه.", image: "/courses/turkish-daily-life.jpg", date: "از ریلزهای پیج", readTime: "۴ دقیقه" },
  { slug: "pharmacy-doctor-turkish", category: "مکالمه", categorySlug: "speaking", title: "در داروخانه و مطب پزشک به ترکی چه بگوییم؟", excerpt: "Reçetem var، Bu ilaç nasıl kullanılır؟ Günde kaç kez؟ Yan etkisi var mı؟ و Randevum var، Ateşim var.", image: "/courses/turkish-conversation-10.jpg", date: "از ریلزهای پیج", readTime: "۴ دقیقه" },
  { slug: "word-ya-turkish", category: "گرامر", categorySlug: "grammar", title: "ریزه‌کاری کلمه Ya در ترکی استانبولی", excerpt: "برای یادگیری ترکی باید ریزه‌کاری‌هایی مثل کلمه Ya را بشناسی؛ هم برای تأکید می‌آید، هم در جمله‌هایی مثل Ya çok tatlısın.", image: "/sections/method-daily-reels.jpg", date: "از ریلزهای پیج", readTime: "۳ دقیقه" },
  { slug: "common-mistake-benim-adim", category: "گرامر", categorySlug: "grammar", title: "اشتباه رایج: Benim adım Ali درست است، var اضافه نکن!", excerpt: "نازنین در ریلزها اشتباه‌های رایج زبان‌آموزها را اصلاح می‌کند؛ مثل اضافه‌کردن اشتباه var به جمله معرفی خود.", image: "/courses/turkish-b1-challenge.jpg", date: "از ریلزهای پیج", readTime: "۲ دقیقه" },
  { slug: "daily-reactions-turkish", category: "اصطلاحات", categorySlug: "idioms", title: "واکنش‌های روزمره ترکی؛ Hadi ya! Boş ver, Aynen, Yok artık!", excerpt: "İyiyim، Hadi ya!، Boş ver، Aynen، Tamam و Yok artık! اصطلاح‌هایی که مکالمه‌ات را طبیعی و استانبولی می‌کند.", image: "/sections/method-shadowing.jpg", date: "از ریلزهای پیج", readTime: "۳ دقیقه" },
];

export const teachers = [
  { name: "نازنین", experience: "مدرس ترکی استانبولی — @turkish_nazaniin", image: "/nazanin.jpg", degree: "دارای مدارک تومر (TÖMER) و TTC" },
];

// جمله‌های واقعی از ریلزهای پیج (به‌جای نظر ساختگی زبان‌آموز)
export const reviews = [
  { name: "Spor yapıyorum", role: "ورزش می‌کنم — سبک زندگی سالم", image: "/nazanin.jpg", text: "Yürüyüş yapıyorum، Sağlıklı besleniyorum، Erken yatıyorum، Bol su içiyorum؛ شش جمله کاربردی برای لایف‌استایل سالم به ترکی." },
  { name: "Başım ağrıyor", role: "سرم درد می‌کند — روزهای مریضی", image: "/nazanin.jpg", text: "Hastayım، Doktora gitmem lazım، Karnım ağrıyor؛ جمله‌هایی که وقتی در ترکیه مریضی، کارت را راه می‌اندازد." },
  { name: "Bakar mısınız?", role: "ببخشید! — خرید در استانبول", image: "/nazanin.jpg", text: "Şuna bakabilir miyim؟ Başka rengi var mı؟ Kart geçiyor mu؟ Son fiyat ne؟" },
  { name: "Çok yoruldum", role: "خیلی خسته شدم — جمله‌های استراحت", image: "/nazanin.jpg", text: "Dinlenmem lazım، Bugün evde kalacağım، Kendime iyi bakıyorum؛ سه جمله برای وقتی فقط به استراحت نیاز داری." },
];

export const faqs = [
  { q: "چطور در کلاس‌های نازنین ثبت‌نام کنم؟", a: "ثبت‌نام کلاس‌ها از طریق دایرکت اینستاگرام @turkish_nazaniin انجام می‌شود. قبل از پیام، هایلایت قرمز پیج را حتماً چک کنید." },
  { q: "نازنین چه مدارکی دارد؟", a: "طبق بیوی پیج، نازنین دارای مدارک تومر (TÖMER) و TTC است و آموزش زبان ترکی استانبولی را با ویدیوهای فان و کاربردی ارائه می‌کند." },
  { q: "کلاس‌ها آنلاین‌اند یا حضوری؟", a: "هر دو: دوره مکالمه ۱۰ جلسه‌ای هم آنلاین و هم حضوری در استانبول برگزار می‌شود و کلاس حضوری ۲۰ جلسه‌ای هم با ظرفیت محدود معرفی شده است." },
  { q: "ترکی استانبولی را در چند ماه می‌شود یاد گرفت؟", a: "نازنین در مصاحبه‌های پیج گفته خودش ترکی استانبولی را در حدود ۴ تا ۶ ماه با روزی ۲ تا ۳ ساعت تمرین یاد گرفته است. این تجربه شخصی اوست، نه تضمین برای همه؛ سرعت یادگیری به تمرین روزانه شما بستگی دارد." },
  { q: "از کجا شروع کنم؟", a: "از هایلایت‌های پیج شروع کنید: «دوره»، «کلمات و اصطلاح»، «تکنیک shadowing»، «آموزشی» و «سوال و جواب». سری روزانه ریلزها هم از روز ۱ در پیج منتشر شده است." },
  { q: "قیمت دوره‌ها چقدر است؟", a: "قیمت‌ها در پیج به‌صورت عمومی اعلام نشده‌اند؛ برای اطلاع از قیمت روز و پکیج فعال، در دایرکت اینستاگرام پیام بدهید." },
];

// هایلایت‌های واقعی پیج
export const newsLogos = [
  { image: "/nazanin.jpg", href: INSTAGRAM, alt: "دوره 👥" },
  { image: "/nazanin.jpg", href: INSTAGRAM, alt: "هنرجوهام 📚" },
  { image: "/nazanin.jpg", href: INSTAGRAM, alt: "کلمات و اصطلاح" },
  { image: "/nazanin.jpg", href: INSTAGRAM, alt: "تکنیک shadowing" },
  { image: "/nazanin.jpg", href: INSTAGRAM, alt: "آموزشی 📖" },
  { image: "/nazanin.jpg", href: INSTAGRAM, alt: "سوال و جواب ⁉️" },
  { image: "/nazanin.jpg", href: INSTAGRAM, alt: "ترکیه 🇹🇷" },
  { image: "/nazanin.jpg", href: INSTAGRAM, alt: "روزمرگی ✨" },
];

export const formatPrice = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
export const discountPercent = (course: Course) => (course.oldPrice > 0 ? Math.round((1 - course.price / course.oldPrice) * 100) : 0);
export { img, asset };
