import Link from "next/link";
import { BarChart3, Star, UsersRound } from "lucide-react";
import { formatPrice, type Course } from "@/lib/data";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="course-card">
      <Link href={`/courses/${course.slug}`} className="course-image"><img src={course.image} alt={course.title} loading="lazy" decoding="async" /><span className="course-badge">{course.category}</span></Link>
      <div className="course-body">
        <Link href={`/courses/${course.slug}`}><h3 className="course-title">{course.title}</h3></Link>
        <div className="course-meta"><span><UsersRound />{course.students}</span><span><Star />{course.rating.toLocaleString("fa-IR")}</span><span><BarChart3 />{course.level}</span></div>
        <p className="course-description">{course.description}</p>
        <div className="course-footer"><div>{course.price > 0 ? <><span className="old-price">{formatPrice(course.oldPrice)}</span><span className="price">{formatPrice(course.price)} <small>تومان</small></span></> : <span className="price">ثبت‌نام از دایرکت</span>}</div><Link className="btn btn-primary" href={`/courses/${course.slug}`}>مشاهده و ثبت‌نام</Link></div>
      </div>
    </article>
  );
}
