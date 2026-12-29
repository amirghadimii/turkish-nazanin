"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Clock3, RotateCcw, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/data";
import { formatNum, getLocalizedPosts, useLang } from "@/lib/i18n";

export function BlogExplorer({ posts: _initialPosts }: { posts: BlogPost[] }) {
  const { lang, isTr } = useLang();
  const posts = getLocalizedPosts(lang);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");
  const categories = ["ALL", ...Array.from(new Set(posts.map((post) => post.category)))];
  const filtered = useMemo(() => {
    const locale = isTr ? "tr" : "fa";
    const q = query.trim().toLocaleLowerCase(locale);
    return posts.filter((post) => (category === "ALL" || post.category === category) && (!q || `${post.title} ${post.excerpt}`.toLocaleLowerCase(locale).includes(q)));
  }, [posts, query, category, isTr]);
  const DirChevron = isTr ? ChevronRight : ChevronLeft;
  return (
    <>
      <div className="catalog-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={isTr ? "Reels derslerinde ara..." : "جست‌وجو در مجله آموزش زبان..."} aria-label={isTr ? "Makale ara" : "جست‌وجوی مقاله"} />
        </div>
      </div>
      <div className="filter-pills" style={{ marginBottom: 28 }}>
        {categories.map((item) => (
          <button className={`filter-pill ${category === item ? "active" : ""}`} aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>
            {item === "ALL" ? (isTr ? "Tüm Yazılar" : "همه مطالب") : item}
          </button>
        ))}
      </div>
      <p className="catalog-count" aria-live="polite">{isTr ? `${formatNum(filtered.length, lang)} eğitim yazısı` : `${formatNum(filtered.length, lang)} مقاله آموزشی`}</p>
      <div className="blog-grid">
        {filtered.map((post) => (
          <div className="fade-in" key={post.slug}>
            <Link href={`/blog/${post.categorySlug}/${post.slug}`} className="blog-card" style={{ height: "100%" }}>
              <div className="blog-card-image"><img src={post.image} alt={post.title} loading="lazy" decoding="async" /></div>
              <div className="blog-card-body">
                <span className="blog-category">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-meta">
                  <span>{post.date}</span>
                  <span><Clock3 size={11} style={{ display: "inline" }} /> {post.readTime}</span>
                  <span className="text-link" style={{ marginInlineStart: "auto" }}>{isTr ? "Oku" : "خواندن"} <DirChevron size={12} /></span>
                </div>
              </div>
            </Link>
          </div>
        ))}
        {!filtered.length && (
          <div className="empty-state" style={{ gridColumn: "1/-1" }}>
            <SearchX size={40} />
            <h3>{isTr ? "Yazı bulunamadı" : "مقاله‌ای پیدا نشد"}</h3>
            <p>{isTr ? "Başka bir konu aramayı deneyin." : "موضوع دیگری را امتحان کنید."}</p>
            <button className="btn btn-outline" onClick={() => { setQuery(""); setCategory("ALL"); }}><RotateCcw size={15} /> {isTr ? "Tümünü Göster" : "نمایش همه"}</button>
          </div>
        )}
      </div>
    </>
  );
}
