function localTurkishCoach(text: string, mode: string, lang: "fa" | "tr") {
  const replacements: [RegExp, string, string, string][] = [
    [
      /\b(benim\s+ad[ıi]m\s+[^\s.,!?]+)\s+var\b/gi,
      "$1",
      "در معرفی اسم به ترکی، فعل var اضافه نمی‌شود؛ شکل درست «Benim adım ...» است (نکته ریلز نازنین).",
      "Kendini tanıtırken «var» eklenmez; doğru kullanım «Benim adım ...» şeklindedir.",
    ],
    [
      /\bherkez\b/gi,
      "herkes",
      "املای درست در ترکی «herkes» (با s) است نه herkez.",
      "Doğru yazım «herkez» değil, «herkes» (s ile) şeklindedir.",
    ],
    [
      /\byaln[ıi][şs]\b/gi,
      "yanlış",
      "املای درست در ترکی «yanlış» (از ریشه yanılmak) است نه yalnış.",
      "Doğru yazım «yalnış» değil, «yanlış» şeklindedir.",
    ],
    [
      /\bbi[şs]ey\b/gi,
      "bir şey",
      "در ترکی معیار «bir şey» همیشه جدا و با r نوشته می‌شود.",
      "Standart Türkçede «bir şey» ayrı ve «r» ile yazılır.",
    ],
    [
      /\bte[şs]ek[üu]r(ler)?\b/gi,
      "teşekkür$1",
      "کلمه «teşekkür» با دو حرف k نوشته می‌شود.",
      "«Teşekkür» kelimesi çift «k» ile yazılır.",
    ],
    [
      /\biyim\b/gi,
      "iyiyim",
      "شکل درست «حالم خوب است» در ترکی «iyiyim» (با دو y) است.",
      "Doğru yazım «iyim» değil, «iyiyim» şeklindedir.",
    ],
    [
      /\bgelicem\b/gi,
      "geleceğim",
      "در نوشتار رسمی، شکل استاندارد «gelicem» عبارت «geleceğim» است.",
      "Yazı dilinde «gelicem» yerine standart «geleceğim» kullanılır.",
    ],
    [
      /\byapcam\b/gi,
      "yapacağım",
      "در نوشتار رسمی، شکل استاندارد «yapcam» عبارت «yapacağım» است.",
      "Yazı dilinde «yapcam» yerine standart «yapacağım» kullanılır.",
    ],
  ];

  let revised = text.trim();
  const notes: string[] = [];
  for (const [pattern, replacement, noteFa, noteTr] of replacements) {
    if (pattern.test(revised)) {
      revised = revised.replace(pattern, replacement);
      notes.push(lang === "tr" ? noteTr : noteFa);
    }
  }
  revised = revised.replace(/\s+([.,!?])/g, "$1").replace(/\s{2,}/g, " ");
  if (revised && !/[.!?]$/.test(revised)) revised += ".";
  const words = revised.split(/\s+/).filter(Boolean);
  const uniqueCount = new Set(words.map((w) => w.toLocaleLowerCase("tr"))).size;

  if (lang === "tr") {
    if (mode === "speaking") {
      return `Yanıtın ${words.length} kelime içeriyor. Akıcılık için cevabı bakmadan yüksek sesle tekrar et (Shadowing tekniği).\n\nKonuşmayı sürdürmek için sonraki sorular:\n1. Neden böyle düşünüyorsun?\n2. Günlük hayatından bir örnek verebilir misin?\n3. İstanbul'da bunu nasıl anlatırdın?\n\nİpucu: Her soruya 2–3 cümleyle yanıt verip sesini kaydet.${notes.length ? `\n\nYazım / Gramer Notları:\n• ${notes.join("\n• ")}` : ""}`;
    }
    return `Gözden Geçirilmiş Metin:\n${revised}\n\n${notes.length ? `Düzeltme Notları:\n• ${notes.join("\n• ")}` : "Temel kural setinde yaygın bir hata bulunmadı. Doğal ifade ve tonlama için yüksek sesle oku!"}\n\nMetin İstatistiği: ${words.length} kelime, ${uniqueCount} benzersiz kelime.`;
  }

  if (mode === "speaking") {
    return `پاسخ شما ${words.length.toLocaleString("fa-IR")} واژه دارد. برای روانی مکالمه (تکنیک Shadowing)، جمله را بدون نگاه‌کردن با صدای بلند تکرار کنید.\n\nقدم بعدی گفت‌وگو به ترکی:\n1. Neden böyle düşünüyorsun? (چرا این‌طور فکر می‌کنی؟)\n2. Günlük hayatından bir örnek verebilir misin? (می‌تونی از روزمره‌ات مثال بزنی؟)\n3. İstanbul'da bunu nasıl anlatırdın? (در استانبول این را چطور می‌گفتی؟)\n\nپیشنهاد: به هر سؤال با دو یا سه جمله ترکی پاسخ دهید و صدای خود را ضبط کنید.${notes.length ? `\n\nنکات اصلاح:\n• ${notes.join("\n• ")}` : ""}`;
  }
  return `متن بازبینی‌شده:\n${revised}\n\n${notes.length ? `نکات اصلاح:\n• ${notes.join("\n• ")}` : "خطای رایجی در الگوهای بررسی‌شده پیدا نشد. عالی! برای طبیعی‌تر شدن، جمله را با صدای بلند تمرین کنید."}\n\nآمار متن: ${words.length.toLocaleString("fa-IR")} واژه، ${uniqueCount.toLocaleString("fa-IR")} واژه یکتا.`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { text?: string; mode?: string; lang?: string };
    const text = String(body.text ?? "").trim();
    const mode = body.mode === "speaking" ? "speaking" : "grammar";
    const lang: "fa" | "tr" = body.lang === "tr" ? "tr" : "fa";
    if (text.length < 3 || text.length > 2500) {
      return Response.json({ message: lang === "tr" ? "Metin 3 ile 2500 karakter arasında olmalıdır." : "متن باید بین ۳ تا ۲۵۰۰ نویسه باشد." }, { status: 400 });
    }
    const key = process.env.OPENAI_API_KEY;
    if (key) {
      try {
        const systemPrompt = lang === "tr"
          ? "You are Nazanin's AI Istanbul Turkish coach. Answer in natural, supportive Turkish. For grammar mode provide a revised Turkish text and explain corrections concisely. For speaking mode respond naturally in Turkish and add one follow-up question and one practical tip."
          : "You are Nazanin's Istanbul Turkish learning coach for Persian speakers. Answer in clear Persian and keep Turkish examples in Turkish. Be accurate, supportive, and concise. For grammar mode provide a revised Turkish sentence and explain corrections. For speaking mode reply naturally in Turkish with Persian translation and add one follow-up question.";
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || "gpt-4o-mini",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: `Mode: ${mode}\nLearner Turkish text:\n${text}` },
            ],
            max_completion_tokens: 800,
          }),
        });
        if (response.ok) {
          const data = await response.json() as { choices?: { message?: { content?: string } }[] };
          const reply = data.choices?.[0]?.message?.content;
          if (reply) return Response.json({ reply, mode: "ai" });
        }
      } catch { /* transparent local fallback below */ }
    }
    return Response.json({
      reply: localTurkishCoach(text, mode, lang),
      mode: "rules",
      notice: lang === "tr"
        ? "Bu yanıt yerel Türkçe kural analizörü ile üretildi. Tam yapay zekâ yanıtı için OPENAI_API_KEY bağlantısı gerekir."
        : "این پاسخ با تحلیل‌گر قواعد محلی ترکی استانبولی تولید شده است. در صورت تنظیم OPENAI_API_KEY، پاسخ هوشمند AI فعال می‌شود.",
    });
  } catch {
    return Response.json({ message: "تحلیل متن انجام نشد." }, { status: 500 });
  }
}
