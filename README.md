# ترکی با نازنین | Nazanin ile Türkçe

وب‌سایت دوزبانه (فارسی RTL / ترکی استانبولی LTR) آموزش زبان ترکی استانبولی با Next.js 16 (App Router) و Tailwind CSS v4.

## اجرای لوکال

```bash
npm install
npm run dev
```

## متغیرهای محیطی (اختیاری)

فایل `.env.local` بسازید:

```env
# اختیاری: در صورت نبود DATABASE_URL، سایت به‌صورت کامل در حالت بدون دیتابیس (stateless) اجرا و بیلد می‌شود.
DATABASE_URL=postgresql://USER:PASSWORD@127.0.0.1:5432/turkish_nazanin_db

# اختیاری: برای پاسخ هوشمند AI در صفحه /service/ai (در نبود آن، تحلیل‌گر قواعد ترکی به‌صورت محلی اجرا می‌شود).
OPENAI_API_KEY=
```

## بیلد Production

```bash
npm run build
npm start
```

## دیپلوی روی Cloudflare Workers

```bash
npm run cf:deploy
```
