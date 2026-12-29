"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { courses as faCourses, faqs as faFaqs, newsLogos as faNewsLogos, posts as faPosts, reviews as faReviews, subscriptionPlans as faPlans, teachers as faTeachers, type BlogPost, type Course } from "./data";

export type Lang = "fa" | "tr";

type LangContextValue = {
  lang: Lang;
  isTr: boolean;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
};

const LangContext = createContext<LangContextValue>({
  lang: "fa",
  isTr: false,
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = "nazanin_lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fa");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "tr" || saved === "fa") {
        setLangState(saved);
      }
    } catch {
      // ignore storage errors
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "tr" ? "ltr" : "rtl";
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, ready]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "fa" ? "tr" : "fa"));

  return (
    <LangContext.Provider value={{ lang, isTr: lang === "tr", setLang, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

export function T({ fa, tr }: { fa: string; tr: string }) {
  const { lang } = useLang();
  return <>{lang === "tr" ? tr : fa}</>;
}

const trCourseMap: Record<string, Partial<Course> & { categoryLabel: string }> = {
  "turkish-conversation-10": {
    title: "İstanbul Türkçesi Konuşma Kursu — 10 Ders Online & İstanbul Yüz Yüze",
    shortTitle: "10 Ders Konuşma",
    description: "Nazanin'in sayfasında tanıttığı konuşma kursu: 10 ders, hem online hem İstanbul'da yüz yüze, gerçek günlük diyalog odaklı.",
    level: "Tüm Seviyeler",
    students: "DM ile Kayıt",
    categoryLabel: "Konuşma",
  },
  "turkish-inperson-20": {
    title: "Yüz Yüze İstanbul Türkçesi Kursu — 20 Ders Sınırlı Kontenjan",
    shortTitle: "20 Ders Yüz Yüze",
    description: "Nazanin'in yüz yüze sınıf serisi: sınırlı kontenjanla 20 ders. Rezervasyon, saat ve konum bilgisi için Instagram DM'den yazın.",
    level: "Tüm Seviyeler",
    students: "DM ile Kayıt",
    categoryLabel: "Yüz Yüze",
  },
  "turkish-business": {
    title: "İş Dünyası İçin İstanbul Türkçesi Konuşma",
    shortTitle: "İş Türkçesi",
    description: "İş toplantıları, profesyonel iletişim ve Türkiye'de çalışma hayatı için pratik iş Türkçesi diyalogları.",
    level: "Orta – İleri",
    students: "DM ile Kayıt",
    categoryLabel: "İş Türkçesi",
  },
  "turkish-daily-life": {
    title: "Seyahat ve İstanbul'da Günlük Yaşam Türkçesi",
    shortTitle: "Seyahat & Yaşam",
    description: "Alışveriş, eczane, doktor, restoran ve İstanbul sokaklarında hemen işinize yarayacak gerçek ifadeler.",
    level: "Başlangıç – Orta",
    students: "DM ile Kayıt",
    categoryLabel: "Konuşma",
  },
  "turkish-words-idioms": {
    title: "Günlük İstanbul Türkçesi Kelime ve Deyimleri",
    shortTitle: "Kelime & Deyimler",
    description: "Sayfanın «Kelimeler & Deyimler» öne çıkanları: her derste telaffuz ve gerçek örneklerle 5 kelime ve 5 pratik cümle.",
    level: "Tüm Seviyeler",
    students: "DM ile Kayıt",
    categoryLabel: "Dil Becerileri",
  },
  "turkish-shadowing": {
    title: "Akıcı Konuşma İçin Shadowing Tekniği",
    shortTitle: "Shadowing Tekniği",
    description: "Nazanin'in özel Shadowing öne çıkan serisi; doğal telaffuz ve akıcı konuşma için eş zamanlı tekrar pratiği.",
    level: "Tüm Seviyeler",
    students: "DM ile Kayıt",
    categoryLabel: "Dil Becerileri",
  },
  "turkish-daily-series": {
    title: "Günlük Türkçe Eğitim Serisi — 1. Günden Devamına",
    shortTitle: "Günlük Reels Serisi",
    description: "Sayfanın günlük eğitim serisi: her gün yeni bir pratik konu; vücut bölümleri, aile, sağlıklı yaşam ve günlük ifadeler.",
    level: "Başlangıç",
    students: "DM ile Kayıt",
    categoryLabel: "Dil Becerileri",
  },
  "turkish-b1-challenge": {
    title: "B1 Seviye Çeviri Meydan Okuması",
    shortTitle: "B1 Meydan Okuma",
    description: "B1 seviyesi cümleleri Türkçeye çevirebiliyorsan harika ilerliyorsun! Yorumlarda Nazanin'in düzeltmeleriyle interaktif pratik.",
    level: "B1",
    students: "DM ile Kayıt",
    categoryLabel: "Konuşma",
  },
  "turkish-packages": {
    title: "Nazanin ile Türkçe Eğitim Paketleri",
    shortTitle: "Eğitim Paketleri",
    description: "Özel dönemlerde indirimle sunulan eğitim paketleri. Aktif paketler ve güncel fiyatlar için DM'den mesaj atın.",
    level: "Tüm Seviyeler",
    students: "DM ile Kayıt",
    categoryLabel: "Konuşma",
  },
  "turkish-conversation-10-plan": {
    title: "10 Ders Online & İstanbul Yüz Yüze Konuşma Paketi",
    shortTitle: "10 Ders Konuşma",
    description: "Sayfada tanıtılan konuşma kursu: dünyanın her yerinden online veya İstanbul'da yüz yüze.",
    level: "Tüm Seviyeler",
    students: "DM ile Kayıt",
    categoryLabel: "Konuşma",
  },
};

export const trCategoryLabels: Record<string, string> = {
  "همه": "Tümü",
  "مکالمه": "Konuşma",
  "حضوری": "Yüz Yüze",
  "بیزینسی": "İş Türkçesi",
  "مهارت‌های زبان": "Dil Becerileri",
};

export function localizeCourse(course: Course, lang: Lang): Course & { displayCategory: string } {
  if (lang === "fa") return { ...course, displayCategory: course.category };
  const tr = trCourseMap[course.slug];
  if (!tr) return { ...course, displayCategory: trCategoryLabels[course.category] ?? course.category };
  return {
    ...course,
    title: tr.title ?? course.title,
    shortTitle: tr.shortTitle ?? course.shortTitle,
    description: tr.description ?? course.description,
    level: tr.level ?? course.level,
    students: tr.students ?? course.students,
    displayCategory: tr.categoryLabel,
  };
}

export function getLocalizedCourses(lang: Lang) {
  return faCourses.map((c) => localizeCourse(c, lang));
}

export function getLocalizedPlans(lang: Lang) {
  return faPlans.map((c) => localizeCourse(c, lang));
}

const trPostMap: Record<string, Partial<BlogPost>> = {
  "body-parts-turkish": {
    category: "Kelimeler",
    title: "Türkçede Vücut Bölümleri — Türkiye'de Hasta Olduğun Günler İçin",
    excerpt: "Baş, göz, kulak, dudak, kalp ve mide; Türkiye'de doktora gittiğinde nerenin ağrıdığını net şekilde anlatmanı sağlayan cümleler.",
    date: "Reels Derslerinden",
    readTime: "3 dk",
  },
  "healthy-lifestyle-turkish": {
    category: "Konuşma",
    title: "Sağlıklı Yaşam İçin 6 Günlük Türkçe Cümle",
    excerpt: "Spor yapıyorum, Yürüyüş yapıyorum, Sağlıklı besleniyorum, Diyet yapıyorum, Erken yatıyorum ve Bol su içiyorum.",
    date: "Reels Derslerinden",
    readTime: "3 dk",
  },
  "family-members-turkish": {
    category: "Kelimeler",
    title: "Türkçede Aile Bireyleri",
    excerpt: "Anne, Baba, Kardeş, Abi, Abla, Eş ve Çocuk — günlük sohbetlerde en çok kullanılan aile kelimeleri.",
    date: "Reels Derslerinden",
    readTime: "3 dk",
  },
  "shopping-turkish": {
    category: "Konuşma",
    title: "Türkiye'de Alışveriş Cümleleri — Bakar mısınız'dan Son fiyat ne'ye",
    excerpt: "Şuna bakabilir miyim? Başka rengi var mı? Kart geçiyor mu? İstanbul mağazalarında hemen işine yarayacak ifadeler.",
    date: "Reels Derslerinden",
    readTime: "4 dk",
  },
  "pharmacy-doctor-turkish": {
    category: "Konuşma",
    title: "Eczanede ve Doktor Muayenesinde Türkçede Ne Söylenir?",
    excerpt: "Reçetem var, Bu ilaç nasıl kullanılır? Günde kaç kez? Yan etkisi var mı? Randevum var, Ateşim var.",
    date: "Reels Derslerinden",
    readTime: "4 dk",
  },
  "word-ya-turkish": {
    category: "Gramer",
    title: "İstanbul Türkçesinde «Ya» Kelimesinin İncelikleri",
    excerpt: "Doğal Türkçe konuşmak için «ya» gibi günlük vurguları bilmelisin: «Ya çok tatlısın», «Hadi ya!» gibi ifadeler.",
    date: "Reels Derslerinden",
    readTime: "3 dk",
  },
  "common-mistake-benim-adim": {
    category: "Gramer",
    title: "Yaygın Hata: «Benim adım Ali» Doğrudur, «var» Ekleme!",
    excerpt: "Nazanin Reels videolarında öğrencilerin sık yaptığı hataları düzeltiyor — kendini tanıtırken gereksiz «var» kullanımı gibi.",
    date: "Reels Derslerinden",
    readTime: "2 dk",
  },
  "daily-reactions-turkish": {
    category: "Deyimler",
    title: "Günlük Türkçe Tepkiler: Hadi ya! Boş ver, Aynen, Yok artık!",
    excerpt: "İyiyim, Hadi ya!, Boş ver, Aynen, Tamam ve Yok artık! Konuşmanı doğal ve İstanbul tarzı yapan günlük tepkiler.",
    date: "Reels Derslerinden",
    readTime: "3 dk",
  },
};

export function getLocalizedPosts(lang: Lang): BlogPost[] {
  if (lang === "fa") return faPosts;
  return faPosts.map((p) => ({ ...p, ...(trPostMap[p.slug] ?? {}) }));
}

export function getLocalizedReviews(lang: Lang) {
  if (lang === "fa") return faReviews;
  return [
    { name: "Spor yapıyorum", role: "Sağlıklı Yaşam — Günlük İfadeler", image: "/nazanin.jpg", text: "Yürüyüş yapıyorum, Sağlıklı besleniyorum, Erken yatıyorum, Bol su içiyorum — sağlıklı bir gün için 6 pratik Türkçe cümle." },
    { name: "Başım ağrıyor", role: "Hasta Olduğun Günler — Doktor & Sağlık", image: "/nazanin.jpg", text: "Hastayım, Doktora gitmem lazım, Karnım ağrıyor — Türkiye'de kendini iyi hissetmediğinde hemen kullanabileceğin cümleler." },
    { name: "Bakar mısınız?", role: "İstanbul'da Alışveriş", image: "/nazanin.jpg", text: "Şuna bakabilir miyim? Başka rengi var mı? Kart geçiyor mu? Son fiyat ne?" },
    { name: "Çok yoruldum", role: "Dinlenme & Günlük Ruh Hali", image: "/nazanin.jpg", text: "Dinlenmem lazım, Bugün evde kalacağım, Kendime iyi bakıyorum — sadece dinlenmek istediğin günler için 3 doğal cümle." },
  ];
}

export function getLocalizedFaqs(lang: Lang) {
  if (lang === "fa") return faFaqs;
  return [
    { q: "Nazanin'in derslerine nasıl kayıt olabilirim?", a: "Ders kayıtları Instagram @turkish_nazaniin üzerinden DM ile yapılmaktadır. Mesaj atmadan önce sayfadaki kırmızı öne çıkanları mutlaka inceleyin." },
    { q: "Nazanin'in hangi sertifikaları var?", a: "Sayfa biyografisine göre Nazanin, TÖMER ve TTC sertifikalarına sahiptir ve eğlenceli, pratik videolarla İstanbul Türkçesi öğretmektedir." },
    { q: "Dersler online mı yoksa yüz yüze mi?", a: "Her ikisi de mevcut: 10 derslik konuşma kursu hem online hem İstanbul'da yüz yüze verilir; ayrıca sınırlı kontenjanlı 20 derslik yüz yüze sınıf açılmaktadır." },
    { q: "İstanbul Türkçesi kaç ayda öğrenilir?", a: "Nazanin kendi deneyiminde günde 2–3 saat düzenli pratikle 4–6 ayda öğrendiğini paylaşmıştır. Bu kişisel bir deneyimdir; ilerleme hızı günlük pratiğinize bağlıdır." },
    { q: "Nereden başlamalıyım?", a: "Sayfadaki öne çıkanlarla başlayabilirsiniz: «Kurslar», «Kelimeler & Deyimler», «Shadowing Tekniği», «Eğitim» ve «Soru-Cevap». Ayrıca 1. günden başlayan günlük Reels serisi mevcuttur." },
    { q: "Kurs ücretleri ne kadar?", a: "Güncel kurs ücretleri ve aktif paket bilgileri için Instagram @turkish_nazaniin hesabına DM gönderebilirsiniz." },
  ];
}

export function getLocalizedTeachers(lang: Lang) {
  if (lang === "fa") return faTeachers;
  return [
    { name: "Nazanin", experience: "İstanbul Türkçesi Eğitmeni — @turkish_nazaniin", image: "/nazanin.jpg", degree: "TÖMER ve TTC Sertifikalı Eğitmen" },
  ];
}

export type HighlightItem = {
  key: "courses" | "students" | "words" | "shadowing" | "lessons" | "qa" | "turkey" | "daily";
  href: string;
  alt: string;
  featured?: boolean;
};

export function getLocalizedHighlights(lang: Lang): HighlightItem[] {
  const href = faNewsLogos[0].href;
  if (lang === "fa") {
    return [
      { key: "courses", href, alt: "دوره‌ها (هایلایت قرمز)", featured: true },
      { key: "students", href, alt: "هنرجوهام" },
      { key: "words", href, alt: "کلمات و اصطلاح" },
      { key: "shadowing", href, alt: "تکنیک Shadowing" },
      { key: "lessons", href, alt: "آموزشی" },
      { key: "qa", href, alt: "سوال و جواب" },
      { key: "turkey", href, alt: "ترکیه" },
      { key: "daily", href, alt: "روزمرگی" },
    ];
  }
  return [
    { key: "courses", href, alt: "Kurslar (Kırmızı)", featured: true },
    { key: "students", href, alt: "Öğrencilerim" },
    { key: "words", href, alt: "Kelime & Deyim" },
    { key: "shadowing", href, alt: "Shadowing Tekniği" },
    { key: "lessons", href, alt: "Eğitim" },
    { key: "qa", href, alt: "Soru & Cevap" },
    { key: "turkey", href, alt: "Türkiye" },
    { key: "daily", href, alt: "Günlük Yaşam" },
  ];
}

export function formatNum(value: number, lang: Lang) {
  return value.toLocaleString(lang === "tr" ? "tr-TR" : "fa-IR");
}
