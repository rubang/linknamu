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
};

// TODO: 아래는 보여 주기용 더미 값이다. 실제 프로필·링크로 교체할 것.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  imageUrl: "/profile.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];

export function findLink(id: string): LinkItem | undefined {
  return links.find((link) => link.id === id);
}
