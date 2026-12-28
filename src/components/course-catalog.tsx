"use client";

import { RotateCcw, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import type { Course } from "@/lib/data";
import { CourseCard } from "./course-card";

const categories = ["همه", "مکالمه", "حضوری", "بیزینسی", "مهارت‌های زبان"];

export function CourseCatalog({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("همه");
  const [sort, setSort] = useState("popular");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fa");
    return courses.filter((course) => (category === "همه" || course.category === category) && (!normalized || `${course.title} ${course.description} ${course.level}`.toLocaleLowerCase("fa").includes(normalized))).sort((a, b) => sort === "cheapest" ? a.price - b.price : sort === "expensive" ? b.price - a.price : sort === "rating" ? b.rating - a.rating : Number(b.featured ?? false) - Number(a.featured ?? false));
  }, [courses, query, category, sort]);
  const reset = () => { setQuery(""); setCategory("همه"); setSort("popular"); };
  return <>
    <div className="catalog-toolbar"><div className="search-box"><Search size={18} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جست‌وجوی دوره؛ مثلاً مکالمه، حضوری یا بیزینسی" aria-label="جست‌وجوی دوره" /></div><select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="مرتب‌سازی"><option value="popular">محبوب‌ترین</option><option value="rating">بالاترین امتیاز</option><option value="cheapest">کمترین قیمت</option><option value="expensive">بیشترین قیمت</option></select></div>
    <div className="filter-pills" style={{ marginBottom: 25 }}>{categories.map((item) => <button className={`filter-pill ${category === item ? "active" : ""}`} aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>{item === "همه" ? "همه دوره‌ها" : item}</button>)}</div>
    <p className="catalog-count" aria-live="polite">{filtered.length.toLocaleString("fa-IR")} دوره برای شما پیدا شد</p>
    <div className="course-grid">{filtered.map((course) => <div className="fade-in" key={course.slug}><CourseCard course={course} /></div>)}{filtered.length === 0 && <div className="empty-state"><SearchX size={42} /><h3>دوره‌ای با این مشخصات پیدا نشد</h3><p>عبارت دیگری را جست‌وجو کنید یا فیلترها را حذف کنید.</p><button className="btn btn-outline" onClick={reset}><RotateCcw size={16} /> حذف فیلترها</button></div>}</div>
  </>;
}
