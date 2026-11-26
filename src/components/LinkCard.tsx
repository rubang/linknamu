"use client";

import type { LinkItem } from "@/data/profile";

function trackClick(id: string) {
  const endpoint = `/api/links/${encodeURIComponent(id)}/click`;
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon을 우선 쓴다.
  if (navigator.sendBeacon?.(endpoint)) return;
  fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
}

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(link.id)}
      className="block w-full rounded-2xl border border-stone-200 bg-white px-5 py-5 text-center font-medium text-stone-800 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
    >
      {link.title}
    </a>
  );
}
