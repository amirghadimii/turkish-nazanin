import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, UsersRound } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { teachers } from "@/lib/data";
export const metadata: Metadata = { title: "نازنین، مدرس ترکی استانبولی" };
export default function AuthorsPage() { return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">خانه</Link><ChevronLeft size={13} /><span>اساتید و نویسندگان</span></div><h1>نازنین، مدرس ترکی استانبولی</h1><p>با مدرسانی که محتوای آموزشی و مسیر یادگیری ترکی با نازنین را طراحی و ارائه می‌کنند آشنا شوید.</p></div></section><section className="section"><div className="container teacher-grid">{teachers.map((teacher, index) => <Reveal key={teacher.name} delay={index * .05}><article className="teacher-card"><div className="teacher-image"><img src={teacher.image} alt={teacher.name} loading="lazy" decoding="async" /></div><div className="teacher-info"><h2 style={{ fontSize: 17, margin: "0 0 7px" }}>{teacher.name}</h2><p>{teacher.degree}</p><span><UsersRound size={14} />{teacher.experience}</span></div></article></Reveal>)}</div></section></main>; }
