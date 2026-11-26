"use client";

import type { LinkItem } from "@/data/profile";

function trackClick(id: string) {
  const endpoint = `/api/links/${encodeURIComponent(id)}/click`;
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon을 우선 쓴다.
  if (navigator.sendBeacon?.(endpoint)) return;
  fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
}

type LinkCardProps = {
  link: LinkItem;
  /** 카드 오른쪽에 보여 줄 누적 클릭 수 */
  clicks: number;
  /** 클릭이 기록된 직후 화면의 숫자를 올리기 위해 부른다. */
  onClicked?: () => void;
};

export default function LinkCard({ link, clicks, onClicked }: LinkCardProps) {
  // mailto: 같은 링크는 새 탭으로 열면 빈 탭만 남으므로 웹 주소만 새 탭으로 연다.
  const isWeb = /^https?:\/\//.test(link.url);

  return (
    <a
      href={link.url}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={() => {
        trackClick(link.id);
        onClicked?.();
      }}
      // 글래스모피즘: 반투명 흰 면 + 배경 흐림 + 위쪽 안쪽 하이라이트.
      // 호버는 면이 조금 밝아지고 1px 떠오르는 정도로만 절제한다.
      // 좌우 여백을 같게(px-16) 두어 클릭 수가 오른쪽에 붙어도 제목은 가운데에 머문다.
      className="relative flex w-full items-center justify-center gap-2.5 rounded-3xl border border-white/70 bg-white/45 px-16 py-[1.125rem] text-[15px] font-semibold text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_30px_-16px_rgba(140,80,45,0.35)] backdrop-blur-xl backdrop-saturate-150 transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_-16px_rgba(140,80,45,0.42)] active:translate-y-0 active:bg-white/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-apricot motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {link.emoji && (
        <span aria-hidden="true" className="text-base leading-none">
          {link.emoji}
        </span>
      )}
      <span>{link.title}</span>
      <span className="absolute right-6 text-xs font-medium text-ink-muted tabular-nums">
        <span className="sr-only">클릭 </span>
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
