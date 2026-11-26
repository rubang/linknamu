import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자 두 겹으로 사진이 살짝 떠 보이게 한다. */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_1px_2px_rgba(120,70,40,0.08),0_18px_40px_-14px_rgba(170,95,55,0.45)] ring-1 ring-white/80">
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={288}
          height={288}
          sizes="(min-width: 640px) 144px, 128px"
          loading="eager"
          className="size-32 rounded-full object-cover sm:size-36"
        />
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight text-ink">
        {profile.name}
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed break-keep text-balance text-ink-muted">
        {profile.bio}
      </p>
    </header>
  );
}
