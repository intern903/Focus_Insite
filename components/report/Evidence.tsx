import { Eye } from "lucide-react";

/** "We noticed…" — a small line tying a finding to something seen on the site. */
export function Evidence({ text }: { text?: string }) {
  if (!text || !text.trim()) return null;
  return (
    <p className="mt-2 flex items-start gap-1.5 text-xs leading-snug text-clay/90">
      <Eye className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
      <span>
        <span className="font-semibold text-sage">We noticed</span> — {text}
      </span>
    </p>
  );
}
