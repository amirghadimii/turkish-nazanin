"use client";

import Link from "next/link";
import { ChevronLeft, Clock3, RotateCcw, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/data";

export function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("همه");
  const categories = ["همه", ...Array.from(new Set(posts.map((post) => post.category)))];
  const filtered = useMemo(() => posts.filter((post) => (category === "همه" || post.category === category) && (!query.trim() || `${post.title} ${post.excerpt}`.toLocaleLowerCase("fa").includes(query.trim().toLocaleLowerCase("fa")))), [posts, query, category]);
  return <><div className="catalog-toolbar"><div className="search-box"><Search size={18} /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جست‌وجو در مجله آموزش زبان..." aria-label="جست‌وجوی مقاله" /></div></div><div className="filter-pills" style={{ marginBottom: 28 }}>{categories.map((item) => <button className={`filter-pill ${category === item ? "active" : ""}`} aria-pressed={category === item} key={item} onClick={() => setCategory(item)}>{item === "همه" ? "همه مطالب" : item}</button>)}</div><p className="catalog-count" aria-live="polite">{filtered.length.toLocaleString("fa-IR")} مقاله آموزشی</p><div className="blog-grid">{filtered.map((post) => <div className="fade-in" key={post.slug}><Link href={`/blog/${post.categorySlug}/${post.slug}`} className="blog-card" style={{ height: "100%" }}><div className="blog-card-image"><img src={post.image} alt={post.title} loading="lazy" decoding="async" /></div><div className="blog-card-body"><span className="blog-category">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><div className="blog-meta"><span>{post.date}</span><span><Clock3 size={11} style={{ display: "inline" }} /> {post.readTime}</span><span className="text-link" style={{ marginRight: "auto" }}>خواندن <ChevronLeft size={12} /></span></div></div></Link></div>)}{!filtered.length && <div className="empty-state" style={{ gridColumn: "1/-1" }}><SearchX size={40} /><h3>مقاله‌ای پیدا نشد</h3><p>موضوع دیگری را امتحان کنید.</p><button className="btn btn-outline" onClick={() => { setQuery(""); setCategory("همه"); }}><RotateCcw size={15} /> نمایش همه</button></div>}</div></>;
}
