import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={208}
        height={208}
        loading="eager"
        unoptimized
        className="size-44 rounded-full object-cover ring-4 ring-white shadow-md sm:size-52"
      />
      <h1 className="mt-8 text-xl font-bold text-stone-900 sm:text-2xl">
        {profile.name}
      </h1>
      <p className="mt-1.5 text-sm text-stone-600 sm:text-base">
        {profile.bio}
      </p>
    </header>
  );
}
