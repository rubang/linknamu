import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

// 와이어프레임(wireframe.png) 구성: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-7 pt-16 pb-20 sm:px-8 sm:pt-24">
      <ProfileHeader profile={profile} />

      <ul className="mt-12 flex flex-col gap-4 sm:mt-14 sm:gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
