"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받은 값과, 이 화면에서 누른 횟수를 따로 들고 있다가 더해서 보여 준다.
  // 그래야 응답이 오기 전에 카드를 눌러도 그 클릭이 덮어써지지 않는다.
  const [serverCounts, setServerCounts] = useState<Counts>({});
  const [localClicks, setLocalClicks] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/links/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => res.json() as Promise<{ counts?: Counts }>)
      .then((data) => {
        if (data.counts) setServerCounts(data.counts);
      })
      // 불러오지 못하면 0회 그대로 둔다.
      .catch(() => {});

    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    setLocalClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  return (
    <ul className="mt-12 flex flex-col gap-4 sm:mt-14 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            clicks={(serverCounts[link.id] ?? 0) + (localClicks[link.id] ?? 0)}
            onClicked={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
