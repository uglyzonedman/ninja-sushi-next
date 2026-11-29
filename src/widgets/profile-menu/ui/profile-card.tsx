"use client";

import { Mail } from "lucide-react";
import Image from "next/image";
import { useSyncExternalStore } from "react";

import { useMe } from "@/entities/user";
import ninjaPhoto from "@/shared/assets/ninja.svg";

// На сервере false, на клиенте после гидрации true — без лишнего useEffect
const noopSubscribe = () => () => {};
const useIsHydrated = () =>
  useSyncExternalStore(noopSubscribe, () => true, () => false);

export const ProfileCard = () => {
  const isHydrated = useIsHydrated();
  const { data: me, isLoading } = useMe();

  return (
    <section className="flex items-center gap-3 md:gap-4 rounded-2xl md:rounded-3xl bg-white p-4 md:p-5 shadow-[0_4px_24px_rgba(29,29,31,0.06)]">
      <div className="flex size-14 md:size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 ring-4 ring-primary/5">
        <Image src={ninjaPhoto} alt="" aria-hidden className="size-10 md:size-11" />
      </div>

      {/* До гидрации всегда скелетон: на сервере нет cookie с токеном,
          и состояние useMe там отличается от клиентского */}
      {!isHydrated || isLoading ? (
        <div className="flex flex-1 flex-col gap-2">
          <span className="h-5 w-2/3 animate-pulse rounded-md bg-[#F4F4F5]" />
          <span className="h-4 w-1/2 animate-pulse rounded-md bg-[#F4F4F5]" />
        </div>
      ) : (
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="text-base md:text-lg font-bold leading-tight text-[#1D1D1F]">
            {me ? "Мой профиль" : "Гость"}
          </h3>
          <p className="flex items-center gap-1.5 text-xs md:text-sm text-[#686870]">
            <Mail className="size-3.5 shrink-0" />
            <span className="truncate">{me?.email ?? "Войдите в аккаунт"}</span>
          </p>
        </div>
      )}
    </section>
  );
};
