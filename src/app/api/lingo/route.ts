function localCoach(text: string, mode: string) {
  const replacements: [RegExp, string, string][] = [
    [/\bi\b/g, "I", "ضمیر I در انگلیسی همیشه با حرف بزرگ نوشته می‌شود."],
    [/\bdont\b/gi, "don't", "شکل مخفف do not صورت don't است."],
    [/\bdoesnt\b/gi, "doesn't", "شکل مخفف does not صورت doesn't است."],
    [/\bmore better\b/gi, "better", "صفت better خودش حالت comparative دارد و more نمی‌گیرد."],
    [/\bmost easiest\b/gi, "easiest", "صفت easiest خودش حالت superlative دارد و most نمی‌گیرد."],
    [/\bI am agree\b/gi, "I agree", "agree فعل است؛ ساختار درست I agree است."],
    [/\bdiscuss about\b/gi, "discuss", "پس از discuss معمولاً about نمی‌آید."],
    [/\bexplain me\b/gi, "explain to me", "در ساختار explain to somebody حرف اضافه to لازم است."],
  ];
  let revised = text.trim(); const notes: string[] = [];
  for (const [pattern, replacement, note] of replacements) if (pattern.test(revised)) { revised = revised.replace(pattern, replacement); notes.push(note); }
  revised = revised.replace(/\s+([.,!?])/g, "$1").replace(/\s{2,}/g, " ");
  if (revised && !/[.!?]$/.test(revised)) revised += ".";
  const words = revised.split(/\s+/).filter(Boolean);
  if (mode === "speaking") return `پاسخ شما ${words.length.toLocaleString("fa-IR")} واژه دارد. برای تمرین مکالمه، پاسخ را با صدای بلند و بدون خواندن تکرار کنید.\n\nقدم بعدی گفت‌وگو:\n1. Why do you feel that way?\n2. Can you give a specific example?\n3. What would you do differently next time?\n\nپیشنهاد: برای هر سؤال با دو یا سه جمله پاسخ دهید و صدای خود را ضبط کنید.${notes.length ? `\n\nنکته نوشتاری:\n• ${notes.join("\n• ")}` : ""}`;
  return `متن بازبینی‌شده:\n${revised}\n\n${notes.length ? `نکات اصلاح:\n• ${notes.join("\n• ")}` : "خطای رایجی از الگوهای این تحلیل‌گر پیدا نشد. ساختار کلی متن را با مدرس یا ابزار زبانی کامل بررسی کنید."}\n\nآمار متن: ${words.length.toLocaleString("fa-IR")} واژه، ${new Set(words.map((word) => word.toLowerCase())).size.toLocaleString("fa-IR")} واژه یکتا.`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { text?: string; mode?: string };
    const text = String(body.text ?? "").trim(); const mode = body.mode === "speaking" ? "speaking" : "grammar";
    if (text.length < 3 || text.length > 2500) return Response.json({ message: "متن باید بین ۳ تا ۲۵۰۰ نویسه باشد." }, { status: 400 });
    const key = process.env.OPENAI_API_KEY;
    if (key) {
      try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` }, body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4o-mini", messages: [{ role: "system", content: "You are Lingo, an English learning coach for Persian speakers. Answer in clear Persian, keep English examples in English. Be accurate, supportive and concise. For grammar mode provide a revised text and explain corrections. For speaking mode respond naturally and add one useful follow-up question and one language tip." }, { role: "user", content: `Mode: ${mode}\nLearner text:\n${text}` }], max_completion_tokens: 800 }) });
        if (response.ok) { const data = await response.json() as { choices?: { message?: { content?: string } }[] }; const reply = data.choices?.[0]?.message?.content; if (reply) return Response.json({ reply, mode: "ai" }); }
      } catch { /* transparent local fallback below */ }
    }
    return Response.json({ reply: localCoach(text, mode), mode: "rules", notice: "این پاسخ با تحلیل‌گر قواعد محلی ساخته شده است، نه مدل هوش مصنوعی. برای پاسخ AI، اتصال سرویس لازم است." });
  } catch { return Response.json({ message: "تحلیل متن انجام نشد." }, { status: 500 }); }
}
