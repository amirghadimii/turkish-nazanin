"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, BookOpenCheck, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";
import { placementQuestions } from "@/lib/placement";
import { formatNum, useLang } from "@/lib/i18n";

type Result = { score: number; level: string; correct: number };
const levelCopyFa: Record<string, { title: string; text: string; course: string; href: string }> = {
  A1: { title: "سطح مبتدی (A1)", text: "از پایه و با یک مسیر اصولی شروع کنید؛ ساختن پایه قوی در همین مرحله مهم‌ترین قدم است.", course: "سری روزانه و لغات و اصطلاحات", href: "/courses/turkish-daily-series" },
  A2: { title: "سطح مقدماتی (A2)", text: "با برخی ساختارهای پایه آشنا هستید. تمرین منظم چهار مهارت به شما کمک می‌کند با اعتمادبه‌نفس بیشتری ارتباط برقرار کنید.", course: "سری روزانه و لغات و اصطلاحات", href: "/courses/turkish-daily-series" },
  B1: { title: "سطح متوسط (B1)", text: "پایه خوبی دارید؛ اکنون زمان تقویت مکالمه، دایره واژگان و استفاده روان‌تر از گرامر است.", course: "دوره مکالمه ۱۰ جلسه‌ای", href: "/courses/turkish-conversation-10" },
  B2: { title: "سطح بالای متوسط (B2)", text: "می‌توانید بسیاری از موقعیت‌ها را مدیریت کنید. تمرین هدفمند مکالمه یا آمادگی تومر قدم بعدی مناسبی است.", course: "مکالمه بیزینسی و چالش B1", href: "/courses/turkish-business" },
  C1: { title: "سطح پیشرفته (C1)", text: "تسلط خوبی بر ساختارها دارید. با تکنیک‌های تخصصی تومر یا مکالمه حرفه‌ای می‌توانید مهارت خود را کامل کنید.", course: "مکالمه بیزینسی و چالش B1", href: "/courses/turkish-business" },
};
const levelCopyTr: Record<string, { title: string; text: string; course: string; href: string }> = {
  A1: { title: "Başlangıç Seviyesi (A1)", text: "Temelden sistemli bir yolla başlayın; sağlam bir temel oluşturmak en önemli adımdır.", course: "Günlük Seri & Kelime ve Deyimler", href: "/courses/turkish-daily-series" },
  A2: { title: "Temel Seviye (A2)", text: "Temel yapılara aşinasınız. Düzenli pratikle çok daha özgüvenli iletişim kurabilirsiniz.", course: "Günlük Seri & Kelime ve Deyimler", href: "/courses/turkish-daily-series" },
  B1: { title: "Orta Seviye (B1)", text: "İyi bir temeliniz var; şimdi konuşma akıcılığı, kelime dağarcığı ve doğal gramer zamanı.", course: "10 Ders Konuşma Kursu", href: "/courses/turkish-conversation-10" },
  B2: { title: "Orta Üstü Seviye (B2)", text: "Birçok durumu rahatça yönetebiliyorsunuz. Hedefli konuşma veya TÖMER hazırlığı harika bir sonraki adımdır.", course: "İş Türkçesi & B1 Meydan Okuma", href: "/courses/turkish-business" },
  C1: { title: "İleri Seviye (C1)", text: "Yapılara çok iyi hakimsiniz. İleri TÖMER teknikleri ve profesyonel konuşma pratiğiyle ustalaşabilirsiniz.", course: "İş Türkçesi & B1 Meydan Okuma", href: "/courses/turkish-business" },
};

export function PlacementTest() {
  const { lang, isTr } = useLang();
  const [started, setStarted] = useState(false); const [index, setIndex] = useState(0); const [answers, setAnswers] = useState<number[]>([]); const [pending, setPending] = useState(false); const [result, setResult] = useState<Result | null>(null); const [error, setError] = useState(""); const [selected, setSelected] = useState<number | null>(null);
  const DirArrow = isTr ? ArrowRight : ArrowLeft;
  const BackChevron = isTr ? ChevronLeft : ChevronRight;

  async function choose(option: number) {
    if (selected !== null || pending) return;
    setSelected(option);
    const nextAnswers = [...answers, option];
    if (index < placementQuestions.length - 1) { window.setTimeout(() => { setAnswers(nextAnswers); setIndex((value) => value + 1); setSelected(null); }, 320); return; }
    setPending(true); setError("");
    try { const response = await fetch("/api/placement", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: nextAnswers }) }); const data = await response.json() as Result & { message?: string }; if (!response.ok) throw new Error(data.message || (isTr ? "Sonuç kaydedilemedi; tekrar deneyin." : "ثبت نتیجه انجام نشد؛ دوباره تلاش کنید.")); setAnswers(nextAnswers); setResult(data); }
    catch (err) { setError(err instanceof Error ? err.message : (isTr ? "Sonuç kaydedilemedi." : "ثبت نتیجه انجام نشد.")); }
    finally { setPending(false); setSelected(null); }
  }
  function restart() { setStarted(false); setIndex(0); setAnswers([]); setResult(null); setError(""); setSelected(null); }
  if (pending) return <div className="test-shell test-start"><span className="spinner" style={{ color: "var(--primary)", width: 34, height: 34 }} /><h2>{isTr ? "Yanıtlarınız analiz ediliyor..." : "در حال تحلیل پاسخ‌ها..."}</h2><p>{isTr ? "Test sonucunuz hesaplanıyor ve kaydediliyor." : "نتیجه آزمون محاسبه و در سامانه ذخیره می‌شود."}</p></div>;
  if (result) {
    const copy = (isTr ? levelCopyTr : levelCopyFa)[result.level];
    return <div className="test-shell test-result"><div className="result-score">{isTr ? `%${formatNum(result.score, lang)}` : `${formatNum(result.score, lang)}٪`}</div><span className="eyebrow">{isTr ? "Test Sonucunuz" : "نتیجه آزمون شما"}</span><h2>{copy.title}</h2><p>{isTr ? `${formatNum(placementQuestions.length, lang)} sorudan ${formatNum(result.correct, lang)} tanesini doğru yanıtladınız. ${copy.text}` : `به ${formatNum(result.correct, lang)} سؤال از ${formatNum(placementQuestions.length, lang)} سؤال پاسخ درست دادید. ${copy.text}`}</p><div className="success-box"><BookOpenCheck size={22} style={{ display: "inline", verticalAlign: "middle" }} /> {isTr ? "Size önerilen kurs:" : "دوره پیشنهادی برای شما:"} <strong>{copy.course}</strong></div><div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}><Link className="btn btn-primary" href={copy.href}>{isTr ? "Önerilen Kursu Gör" : "مشاهده دوره پیشنهادی"} <DirArrow size={16} /></Link><button className="btn btn-outline" onClick={restart}><RotateCcw size={15} /> {isTr ? "Testi Tekrarla" : "آزمون دوباره"}</button></div><div style={{ textAlign: isTr ? "left" : "right", marginTop: 35 }}><h3>{isTr ? "Yanıtların İncelenmesi" : "مرور پاسخ‌ها و نکات آموزشی"}</h3>{placementQuestions.map((question, i) => <div key={question.question} style={{ borderBottom: "1px solid var(--line)", padding: "16px 0" }}><div dir="ltr" style={{ textAlign: "left", fontSize: 13, lineHeight: 1.8 }}>{i + 1}. {question.question}</div><p style={{ fontSize: 11, margin: "8px 0", color: answers[i] === question.answer ? "var(--green-text)" : "#bd4848" }}>{answers[i] === question.answer ? <CheckCircle2 size={15} style={{ display: "inline", verticalAlign: "middle" }} /> : <XCircle size={15} style={{ display: "inline", verticalAlign: "middle" }} />} {isTr ? "Doğru cevap:" : "پاسخ درست:"} <bdi>{question.options[question.answer]}</bdi></p><p style={{ fontSize: 11 }}>{question.explanation}</p></div>)}</div></div>;
  }
  if (!started) return <div className="test-shell test-start"><Award size={55} /><h2>{isTr ? "Nazanin ile Ücretsiz İstanbul Türkçesi Seviye Testi" : "آزمون تعیین سطح رایگان ترکی استانبولی با نازنین"}</h2><p>{isTr ? "Nazanin'in Reels derslerinden seçilen 10 soruyu yanıtlayarak Türkçe seviyeniz hakkında ön değerlendirme alın. Yaklaşık 5 dakika sürer ve sonunda uygun kurs önerilir." : "با پاسخ به ۱۰ سؤال از لغات و جمله‌های ریلزهای نازنین، تخمین اولیه‌ای از سطح ترکی خود به دست آورید. زمان تقریبی آزمون ۵ دقیقه است و در پایان دوره مناسب پیشنهاد می‌شود."}</p><button className="btn btn-primary" onClick={() => setStarted(true)}>{isTr ? "Testi Başlat" : "شروع آزمون"} <DirArrow size={17} /></button><p style={{ fontSize: 10, marginTop: 18 }}>{isTr ? "Bu test kurs seçiminize rehberlik eder; dört becerinin tam ölçümünün yerini tutmaz." : "این آزمون برای راهنمایی انتخاب دوره است و جایگزین ارزیابی کامل چهار مهارت نیست."}</p></div>;
  const question = placementQuestions[index];
  return <div className="test-shell"><div className="test-progress-head"><span>{isTr ? `Soru ${formatNum(index + 1, lang)} / ${formatNum(placementQuestions.length, lang)}` : `سؤال ${formatNum(index + 1, lang)} از ${formatNum(placementQuestions.length, lang)}`}</span><span>{isTr ? `%${formatNum(Math.round((index + 1) / placementQuestions.length * 100), lang)} tamamlandı` : `${formatNum(Math.round((index + 1) / placementQuestions.length * 100), lang)}٪ تکمیل شده`}</span></div><div className="test-progress"><span style={{ width: `${(index + 1) / placementQuestions.length * 100}%` }} /></div><div key={index} className="fade-in"><h2 className="test-question">{question.question}</h2><div className="test-options">{question.options.map((option, optionIndex) => <button className={`test-option ${selected === optionIndex ? "selected" : ""}`} aria-pressed={selected === optionIndex} disabled={selected !== null} onClick={() => choose(optionIndex)} key={option}>{String.fromCharCode(65 + optionIndex)}. {option}</button>)}</div></div>{error && <div className="form-status error" role="alert" style={{ marginTop: 15 }}>{error}</div>}<button className="text-link" style={{ border: 0, background: "none", marginTop: 24 }} disabled={index === 0} onClick={() => { setIndex((value) => value - 1); setAnswers((current) => current.slice(0, -1)); }}><BackChevron size={15} /> {isTr ? "Önceki Soru" : "سؤال قبلی"}</button></div>;
}
