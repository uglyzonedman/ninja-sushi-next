import { notFound } from "next/navigation";

import { profileMenu } from "@/widgets/profile-menu";

export const ProfilePage = ({ type }: { type: string }) => {
  const item = profileMenu.find((menuItem) => menuItem.id === type);

  if (!item) notFound();

  const { icon: Icon, label } = item;

  return (
    <section className="flex min-h-80 flex-col rounded-2xl md:rounded-3xl bg-white p-4 md:p-6 shadow-[0_4px_24px_rgba(29,29,31,0.06)]">
      <header className="flex items-center gap-3 border-b border-[#F4F4F5] pb-4 md:pb-5">
        <span className="flex size-10 md:size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
        <h1 className="text-xl md:text-2xl font-bold text-[#1D1D1F]">
          {label}
        </h1>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center">
        <span className="flex size-16 md:size-20 items-center justify-center rounded-full bg-[#F4F4F5] text-[#B4B4BA]">
          <Icon className="size-8 md:size-10" strokeWidth={1.5} />
        </span>
        <p className="max-w-sm text-sm md:text-base text-[#686870]">
          Здесь пока пусто
        </p>
      </div>
    </section>
  );
};
