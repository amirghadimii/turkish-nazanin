"use client";

import Link from "next/link";
import { BarChart3, Star, UsersRound } from "lucide-react";
import { formatPrice, type Course } from "@/lib/data";
import { formatNum, localizeCourse, useLang } from "@/lib/i18n";

export function CourseCard({ course }: { course: Course }) {
  const { lang, isTr } = useLang();
  const item = localizeCourse(course, lang);
  return (
    <article className="course-card">
      <Link href={`/courses/${item.slug}`} className="course-image"><img src={item.image} alt={item.title} width={800} height={450} loading="lazy" decoding="async" /><span className="course-badge">{item.displayCategory}</span></Link>
      <div className="course-body">
        <Link href={`/courses/${item.slug}`}><h3 className="course-title">{item.title}</h3></Link>
        <div className="course-meta"><span><UsersRound />{item.students}</span><span><Star />{formatNum(item.rating, lang)}</span><span><BarChart3 />{item.level}</span></div>
        <p className="course-description">{item.description}</p>
        <div className="course-footer"><div>{item.price > 0 ? <><span className="old-price">{formatPrice(item.oldPrice)}</span><span className="price">{formatPrice(item.price)} <small>{isTr ? "TL" : "تومان"}</small></span></> : <span className="price">{isTr ? "DM ile Kayıt" : "ثبت‌نام از دایرکت"}</span>}</div><Link className="btn btn-primary" href={`/courses/${item.slug}`}>{isTr ? "İncele & Kayıt" : "مشاهده و ثبت‌نام"}</Link></div>
      </div>
    </article>
  );
}
