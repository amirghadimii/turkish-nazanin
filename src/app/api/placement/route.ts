import { db } from "@/db";
import { placementResults } from "@/db/schema";
import { evaluatePlacement, placementQuestions } from "@/lib/placement";
import { getCurrentUser } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { answers?: unknown };
    if (!Array.isArray(body.answers) || body.answers.length !== placementQuestions.length || !body.answers.every((answer) => Number.isInteger(answer) && Number(answer) >= 0 && Number(answer) <= 3)) return Response.json({ message: "پاسخ‌های آزمون کامل نیست." }, { status: 400 });
    const answers = body.answers.map(Number);
    const result = evaluatePlacement(answers);
    if (db) {
      try {
        const user = await getCurrentUser();
        await db.insert(placementResults).values({ phone: user?.phone ?? null, score: result.score, level: result.level, answers });
      } catch {
        // return evaluated placement result even if optional DB persistence fails
      }
    }
    return Response.json({ ok: true, ...result });
  } catch {
    return Response.json({ message: "محاسبه نتیجه انجام نشد؛ دوباره تلاش کنید." }, { status: 500 });
  }
}
