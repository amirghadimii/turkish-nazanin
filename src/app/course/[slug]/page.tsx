import { redirect } from "next/navigation";
export default async function LegacyCoursePage({ params }: { params: Promise<{ slug: string }> }) { redirect(`/courses/${(await params).slug}`); }
