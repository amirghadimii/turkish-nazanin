export const placementQuestions = [
  { question: "«سر» به ترکی استانبولی چه می‌شود؟", options: ["göz", "baş", "kulak", "kalp"], answer: 1, explanation: "baş یعنی سر؛ göz چشم، kulak گوش و kalp قلب است." },
  { question: "کدام جمله یعنی «ورزش می‌کنم»؟", options: ["Erken yatıyorum", "Spor yapıyorum", "Çok yoruldum", "Hastayım"], answer: 1, explanation: "Spor yapıyorum یعنی ورزش می‌کنم؛ از سری جمله‌های سبک زندگی سالم پیج." },
  { question: "«مادر» به ترکی چه می‌شود؟", options: ["Abla", "Eş", "Anne", "Kardeş"], answer: 2, explanation: "Anne مادر، Baba پدر، Abla خواهر بزرگ‌تر و Kardeş خواهر و برادر است." },
  { question: "برای صدا زدن فروشنده در مغازه چه می‌گوییم؟", options: ["Bakar mısınız?", "Boş ver", "Hadi ya!", "Yok artık!"], answer: 0, explanation: "Bakar mısınız؟ یعنی «ببخشید، می‌شود توجه کنید؟» و در خرید کاربرد دارد." },
  { question: "کدام جمله درست است؟", options: ["Benim adım var Ali", "Benim adım Ali", "Adım var Ali", "Ben adım Ali var"], answer: 1, explanation: "اشتباه رایج زبان‌آموزها اضافه‌کردن var است؛ درستش Benim adım Ali است." },
  { question: "«خیلی خسته شدم» به ترکی؟", options: ["Çok yoruldum", "Çok güzel", "İyiyim", "Tamam"], answer: 0, explanation: "Çok yoruldum یعنی خیلی خسته شدم؛ Dinlenmem lazım یعنی باید استراحت کنم." },
  { question: "در داروخانه برای پرسیدن «روزی چند بار؟» چه می‌گوییم؟", options: ["Son fiyat ne?", "Günde kaç kez?", "Başka rengi var mı?", "Kart geçiyor mu?"], answer: 1, explanation: "Günde kaç kez؟ یعنی روزی چند بار؟ برای نحوه مصرف دارو پرسیده می‌شود." },
  { question: "«معده» به ترکی چه می‌شود؟", options: ["dudak", "mide", "göz", "baş"], answer: 1, explanation: "mide معده است؛ dudak لب و göz چشم." },
  { question: "کدام عبارت یعنی «بی‌خیال»؟", options: ["Aynen", "Boş ver", "Hadi ya!", "İnanmıyorum"], answer: 1, explanation: "Boş ver یعنی بی‌خیال/ولش کن؛ Aynen یعنی دقیقاً همین‌طور." },
  { question: "«دیروز چه کار کردی؟» به ترکی (سطح B1)؟", options: ["Dün ne yaptınız?", "Dün ne yaptın?", "Yarın ne yaptın?", "Bugün ne yaptın var?"], answer: 1, explanation: "Dün ne yaptın؟ درست است؛ فعل باید مفرد باشد، نه جمع — همان اصلاحی که نازنین در کامنت‌ها انجام می‌دهد." },
];

export function evaluatePlacement(answers: number[]) {
  const correct = answers.reduce((sum, answer, index) => sum + (answer === placementQuestions[index]?.answer ? 1 : 0), 0);
  const level = correct <= 2 ? "A1" : correct <= 4 ? "A2" : correct <= 6 ? "B1" : correct <= 8 ? "B2" : "C1";
  return { correct, score: correct * 10, level };
}
