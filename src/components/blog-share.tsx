"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";

export function BlogShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    if (navigator.share) { try { await navigator.share({ title, url: location.href }); return; } catch { return; } }
    await navigator.clipboard.writeText(location.href); setCopied(true); window.setTimeout(() => setCopied(false), 2000);
  }
  return <button className="btn btn-outline" onClick={share} style={{ marginTop: 25 }}>{copied ? <Check size={16} /> : <Share2 size={16} />}{copied ? "لینک کپی شد" : "اشتراک‌گذاری مقاله"}</button>;
}
