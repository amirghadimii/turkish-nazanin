"use client";

import { Check, Clipboard, MessageSquareText, Send, Sparkles, SpellCheck2 } from "lucide-react";
import { useState } from "react";
import { formatNum, useLang } from "@/lib/i18n";

export function LingoPractice() {
  const { lang, isTr } = useLang();
  const [mode, setMode] = useState<"grammar" | "speaking">("grammar");
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ reply: string; mode: string; notice?: string } | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function analyze() {
    if (text.trim().length < 3) {
      setError(isTr ? "Lütfen önce bir Türkçe cümle veya metin yazın." : "ابتدا یک جمله یا متن ترکی استانبولی وارد کنید.");
      return;
    }
    setPending(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/lingo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, mode, lang }),
      });
      const data = await response.json() as { reply?: string; mode?: string; notice?: string; message?: string };
      if (!response.ok) throw new Error(data.message);
      setResult({ reply: data.reply!, mode: data.mode!, notice: data.notice });
    } catch (err) {
      setError(err instanceof Error ? err.message : (isTr ? "Analiz tamamlanamadı." : "تحلیل انجام نشد."));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="contact-form-box">
      <div className="filter-pills" style={{ marginBottom: 20 }}>
        <button className={`filter-pill ${mode === "grammar" ? "active" : ""}`} onClick={() => { setMode("grammar"); setResult(null); }}>
          <SpellCheck2 size={15} style={{ display: "inline", verticalAlign: "middle" }} /> {isTr ? "Yazım & Gramer Düzeltme" : "اصلاح متن و گرامر ترکی"}
        </button>
        <button className={`filter-pill ${mode === "speaking" ? "active" : ""}`} onClick={() => { setMode("speaking"); setResult(null); }}>
          <MessageSquareText size={15} style={{ display: "inline", verticalAlign: "middle" }} /> {isTr ? "Konuşma Pratiği" : "تمرین مکالمه ترکی"}
        </button>
      </div>
      <div className="field">
        <label htmlFor="lingo-text">{isTr ? "Türkçe cümlenizi veya metninizi yazın" : "متن یا جمله ترکی استانبولی خود را وارد کنید"}</label>
        <textarea
          id="lingo-text"
          dir="ltr"
          style={{ textAlign: "left", minHeight: 150 }}
          value={text}
          maxLength={2500}
          onChange={(e) => setText(e.target.value)}
          placeholder={mode === "grammar" ? "Örn: Benim adım Ali var, yarın İstanbul'a gelicem..." : "Örn: Spor yapıyorum ve her gün yürüyüşe çıkıyorum..."}
        />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
        <span className="muted" style={{ fontSize: 10 }}>{formatNum(text.length, lang)} / {formatNum(2500, lang)} {isTr ? "karakter" : "نویسه"}</span>
        <button
          className="text-link"
          style={{ border: 0, background: "none" }}
          onClick={() => setText(mode === "grammar" ? "Benim adım Ali var, herkez bu yalnış bişey diyor ama yarın gelicem ve teşekürler" : "Bugün çok yoruldum ama akşam yürüyüş yapıyorum ve bol su içiyorum.")}
        >
          {isTr ? "Örnek Metin" : "نمونه متن ترکی"}
        </button>
      </div>
      {error && <div className="form-status error" role="alert" style={{ marginTop: 12 }}>{error}</div>}
      <button className="btn btn-primary" onClick={analyze} disabled={pending} style={{ marginTop: 18, width: "100%" }}>
        {pending ? <span className="spinner" /> : <Send size={16} />}
        {pending ? (isTr ? "Analiz ediliyor..." : "در حال تحلیل...") : (isTr ? "Analiz Et & Geri Bildirim Al" : "تحلیل و دریافت بازخورد")}
      </button>
      {result && (
        <div style={{ background: "var(--soft)", border: "1px solid var(--line)", borderRadius: 16, padding: 22, marginTop: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 12 }}>
            <Sparkles size={18} color="var(--primary)" />
            <strong style={{ fontSize: 13 }}>{result.mode === "ai" ? (isTr ? "Akıllı Türkçe Koçu" : "بازخورد هوشمند AI") : (isTr ? "Türkçe Kural Koçu" : "بازخورد مربی قواعد ترکی")}</strong>
            <button className="icon-btn" style={{ width: 33, height: 33, marginInlineStart: "auto" }} aria-label={isTr ? "Yanıtı kopyala" : "کپی پاسخ"} onClick={async () => { await navigator.clipboard.writeText(result.reply); setCopied(true); setTimeout(() => setCopied(false), 1600); }}>
              {copied ? <Check size={14} /> : <Clipboard size={14} />}
            </button>
          </div>
          <p dir="auto" style={{ whiteSpace: "pre-wrap", fontSize: 12, lineHeight: 2.2, color: "#514a5e", margin: 0 }}>{result.reply}</p>
          {result.notice && <p style={{ color: "var(--muted)", fontSize: 10, lineHeight: 1.9, borderTop: "1px solid var(--line)", paddingTop: 10, marginBottom: 0 }}>{result.notice}</p>}
        </div>
      )}
    </div>
  );
}
