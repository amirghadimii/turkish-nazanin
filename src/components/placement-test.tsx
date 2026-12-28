"use client";

import Link from "next/link";
import { ArrowLeft, Award, BookOpenCheck, CheckCircle2, ChevronRight, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";
import { placementQuestions } from "@/lib/placement";

type Result = { score: number; level: string; correct: number };
const levelCopy: Record<string, { title: string; text: string; course: string; href: string }> = {
  A1: { title: "سطح مبتدی (A1)", text: "از پایه و با یک مسیر اصولی شروع کنید؛ ساختن پایه قوی در همین مرحله مهم‌ترین قدم است.", course: "سری روزانه و لغات و اصطلاحات", href: "/courses/turkish-daily-series" },
  A2: { title: "سطح مقدماتی (A2)", text: "با برخی ساختارهای پایه آشنا هستید. تمرین منظم چهار مهارت به شما کمک می‌کند با اعتمادبه‌نفس بیشتری ارتباط برقرار کنید.", course: "سری روزانه و لغات و اصطلاحات", href: "/courses/turkish-daily-series" },
  B1: { title: "سطح متوسط (B1)", text: "پایه خوبی دارید؛ اکنون زمان تقویت مکالمه، دایره واژگان و استفاده روان‌تر از گرامر است.", course: "دوره مکالمه ۱۰ جلسه‌ای", href: "/courses/turkish-conversation-10" },
  B2: { title: "سطح بالای متوسط (B2)", text: "می‌توانید بسیاری از موقعیت‌ها را مدیریت کنید. تمرین هدفمند مکالمه یا آمادگی تومر قدم بعدی مناسبی است.", course: "مکالمه بیزینسی و چالش B1", href: "/courses/turkish-business" },
  C1: { title: "سطح پیشرفته (C1)", text: "تسلط خوبی بر ساختارها دارید. با تکنیک‌های تخصصی تومر یا مکالمه حرفه‌ای می‌توانید مهارت خود را کامل کنید.", course: "مکالمه بیزینسی و چالش B1", href: "/courses/turkish-business" },
};
export function PlacementTest() {
  const [started, setStarted] = useState(false); const [index, setIndex] = useState(0); const [answers, setAnswers] = useState<number[]>([]); const [pending, setPending] = useState(false); const [result, setResult] = useState<Result | null>(null); const [error, setError] = useState(""); const [selected, setSelected] = useState<number | null>(null);
  async function choose(option: number) {
    if (selected !== null || pending) return;
    setSelected(option);
    const nextAnswers = [...answers, option];
    if (index < placementQuestions.length - 1) { window.setTimeout(() => { setAnswers(nextAnswers); setIndex((value) => value + 1); setSelected(null); }, 320); return; }
    setPending(true); setError("");
    try { const response = await fetch("/api/placement", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: nextAnswers }) }); const data = await response.json() as Result & { message?: string }; if (!response.ok) throw new Error(data.message || "ثبت نتیجه انجام نشد؛ دوباره تلاش کنید."); setAnswers(nextAnswers); setResult(data); }
    catch (err) { setError(err instanceof Error ? err.message : "ثبت نتیجه انجام نشد."); }
    finally { setPending(false); setSelected(null); }
  }
  function restart() { setStarted(false); setIndex(0); setAnswers([]); setResult(null); setError(""); setSelected(null); }
  if (pending) return <div className="test-shell test-start"><span className="spinner" style={{ color: "var(--primary)", width: 34, height: 34 }} /><h2>در حال تحلیل پاسخ‌ها...</h2><p>نتیجه آزمون محاسبه و در سامانه ذخیره می‌شود.</p></div>;
  if (result) { const copy = levelCopy[result.level]; return <div className="test-shell test-result"><div className="result-score">{result.score.toLocaleString("fa-IR")}٪</div><span className="eyebrow">نتیجه آزمون شما</span><h2>{copy.title}</h2><p>به {result.correct.toLocaleString("fa-IR")} سؤال از {placementQuestions.length.toLocaleString("fa-IR")} سؤال پاسخ درست دادید. {copy.text}</p><div className="success-box"><BookOpenCheck size={22} style={{ display: "inline", verticalAlign: "middle" }} /> دوره پیشنهادی برای شما: <strong>{copy.course}</strong></div><div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}><Link className="btn btn-primary" href={copy.href}>مشاهده دوره پیشنهادی <ArrowLeft size={16} /></Link><button className="btn btn-outline" onClick={restart}><RotateCcw size={15} /> آزمون دوباره</button></div><div style={{ textAlign: "right", marginTop: 35 }}><h3>مرور پاسخ‌ها و نکات آموزشی</h3>{placementQuestions.map((question, i) => <div key={question.question} style={{ borderBottom: "1px solid var(--line)", padding: "16px 0" }}><div dir="ltr" style={{ textAlign: "left", fontSize: 13, lineHeight: 1.8 }}>{i + 1}. {question.question}</div><p style={{ fontSize: 11, margin: "8px 0", color: answers[i] === question.answer ? "var(--green-text)" : "#bd4848" }}>{answers[i] === question.answer ? <CheckCircle2 size={15} style={{ display: "inline", verticalAlign: "middle" }} /> : <XCircle size={15} style={{ display: "inline", verticalAlign: "middle" }} />} پاسخ درست: <bdi>{question.options[question.answer]}</bdi></p><p style={{ fontSize: 11 }}>{question.explanation}</p></div>)}</div></div>; }
  if (!started) return <div className="test-shell test-start"><Award size={55} /><h2>آزمون تعیین سطح رایگان ترکی استانبولی با نازنین</h2><p>با پاسخ به ۱۰ سؤال از لغات و جمله‌های ریلزهای نازنین، تخمین اولیه‌ای از سطح ترکی خود به دست آورید. زمان تقریبی آزمون ۵ دقیقه است و در پایان دوره مناسب پیشنهاد می‌شود.</p><button className="btn btn-primary" onClick={() => setStarted(true)}>شروع آزمون <ArrowLeft size={17} /></button><p style={{ fontSize: 10, marginTop: 18 }}>این آزمون برای راهنمایی انتخاب دوره است و جایگزین ارزیابی کامل چهار مهارت نیست.</p></div>;
  const question = placementQuestions[index];
  return <div className="test-shell"><div className="test-progress-head"><span>سؤال {(index + 1).toLocaleString("fa-IR")} از {placementQuestions.length.toLocaleString("fa-IR")}</span><span>{Math.round((index + 1) / placementQuestions.length * 100).toLocaleString("fa-IR")}٪ تکمیل شده</span></div><div className="test-progress"><span style={{ width: `${(index + 1) / placementQuestions.length * 100}%` }} /></div><div key={index} className="fade-in"><h2 className="test-question">{question.question}</h2><div className="test-options">{question.options.map((option, optionIndex) => <button className={`test-option ${selected === optionIndex ? "selected" : ""}`} aria-pressed={selected === optionIndex} disabled={selected !== null} onClick={() => choose(optionIndex)} key={option}>{String.fromCharCode(65 + optionIndex)}. {option}</button>)}</div></div>{error && <div className="form-status error" role="alert" style={{ marginTop: 15 }}>{error}</div>}<button className="text-link" style={{ border: 0, background: "none", marginTop: 24 }} disabled={index === 0} onClick={() => { setIndex((value) => value - 1); setAnswers((current) => current.slice(0, -1)); }}><ChevronRight size={15} /> سؤال قبلی</button></div>;
}
