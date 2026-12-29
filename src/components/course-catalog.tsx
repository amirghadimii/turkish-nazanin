"use client";

import { RotateCcw, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import type { Course } from "@/lib/data";
import { formatNum, localizeCourse, trCategoryLabels, useLang } from "@/lib/i18n";
import { CourseCard } from "./course-card";

const categories = ["همه", "مکالمه", "حضوری", "بیزینسی", "مهارت‌های زبان"];

export function CourseCatalog({ courses }: { courses: Course[] }) {
  const { lang, isTr } = useLang();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [sort, setSort] = useState("popular");
  const filtered = useMemo(() => {
    const locale = isTr ? "tr" : "fa";
    const normalized = query.trim().toLocaleLowerCase(locale);
    return courses
      .filter((course) => {
        const loc = localizeCourse(course, lang);
        return (category === "همه" || course.category === category) && (!normalized || `${loc.title} ${loc.description} ${loc.level} ${course.title}`.toLocaleLowerCase(locale).includes(normalized));
      })
      .sort((a, b) => sort === "cheapest" ? a.price - b.price : sort === "expensive" ? b.price - a.price : sort === "rating" ? b.rating - a.rating : Number(b.featured ?? false) - Number(a.featured ?? false));
  }, [courses, query, category, sort, lang, isTr]);
  const reset = () => { setQuery(""); setCategory("همه"); setSort("popular"); };
  return <>
    <div className="catalog-toolbar">
      <div className="search-box"><Search size={18} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={isTr ? "Kurs ara; örn. konuşma, yüz yüze veya iş..." : "جست‌وجوی دوره؛ مثلاً مکالمه، حضوری یا بیزینسی"} aria-label={isTr ? "Kurs ara" : "جست‌وجوی دوره"} /></div>
      <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={isTr ? "Sıralama" : "مرتب‌سازی"}>
        <option value="popular">{isTr ? "En Popüler" : "محبوب‌ترین"}</option>
        <option value="rating">{isTr ? "En Yüksek Puan" : "بالاترین امتیاز"}</option>
        <option value="cheapest">{isTr ? "En Düşük Fiyat" : "کمترین قیمت"}</option>
        <option value="expensive">{isTr ? "En Yüksek Fiyat" : "بیشترین قیمت"}</option>
      </select>
    </div>
    <div className="filter-pills" style={{ marginBottom: 25 }}>{categories.map((item) => <button className={`filter-pill ${category === item ? "active" : ""}`} aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>{isTr ? (item === "همه" ? "Tüm Kurslar" : (trCategoryLabels[item] ?? item)) : (item === "همه" ? "همه دوره‌ها" : item)}</button>)}</div>
    <p className="catalog-count" aria-live="polite">{isTr ? `${formatNum(filtered.length, lang)} kurs bulundu` : `${formatNum(filtered.length, lang)} دوره برای شما پیدا شد`}</p>
    <div className="course-grid">{filtered.map((course) => <div className="fade-in" key={course.slug}><CourseCard course={course} /></div>)}{filtered.length === 0 && <div className="empty-state"><SearchX size={42} /><h3>{isTr ? "Bu kriterlere uygun kurs bulunamadı" : "دوره‌ای با این مشخصات پیدا نشد"}</h3><p>{isTr ? "Farklı bir kelime deneyin veya filtreleri temizleyin." : "عبارت دیگری را جست‌وجو کنید یا فیلترها را حذف کنید."}</p><button className="btn btn-outline" onClick={reset}><RotateCcw size={16} /> {isTr ? "Filtreleri Temizle" : "حذف فیلترها"}</button></div>}</div>
  </>;
}
