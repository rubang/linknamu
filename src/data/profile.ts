export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 키. 한번 정하면 바꾸지 않는다. */
  id: string;
  title: string;
  url: string;
  /** 제목 앞에 붙는 장식용 이모지 (스크린 리더는 읽지 않음) */
  emoji?: string;
};

export const profile: Profile = {
  name: "이동혁",
  bio: "위스키 즐기는 개발자 | 인생의 의미를 찾아가는 중이에요",
  imageUrl: "/rubang.png",
};

export const links: LinkItem[] = [
  { id: "github", emoji: "🗿", title: "깃허브", url: "https://github.com/rubang" },
  {
    id: "blog",
    emoji: "🖊️",
    title: "블로그",
    url: "https://medium.com/aha-official/all?topic=development",
  },
  { id: "email", emoji: "📮", title: "이메일", url: "mailto:devrubang@gmail.com" },
];

export function findLink(id: string): LinkItem | undefined {
  return links.find((link) => link.id === id);
}
