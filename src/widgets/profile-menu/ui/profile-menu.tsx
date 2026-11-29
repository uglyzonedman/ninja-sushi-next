"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { profileMenu } from "../model/menu";

export const ProfileMenu = () => {
  const pathname = usePathname();

  return (
    <nav className="rounded-2xl md:rounded-3xl bg-white p-2 shadow-[0_4px_24px_rgba(29,29,31,0.06)]">
      <ul className="flex flex-col gap-1">
        {profileMenu.map(({ id, label, link, icon: Icon }) => {
          const isActive = pathname === link;

          return (
            <li key={id}>
              <Link
                href={link}
                aria-current={isActive ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-xl md:rounded-2xl p-2 pr-3 transition-colors ${
                  isActive ? "bg-primary/10" : "hover:bg-[#F7F7F8]"
                }`}
              >
                <span
                  className={`flex size-10 md:size-11 shrink-0 items-center justify-center rounded-full transition-all ${
                    isActive
                      ? "bg-primary text-white shadow-[0_6px_16px_rgba(255,102,51,0.35)]"
                      : "bg-[#F4F4F5] text-[#686870] group-hover:bg-primary/10 group-hover:text-primary"
                  }`}
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>

                <span
                  className={`flex-1 text-sm md:text-base font-medium ${
                    isActive ? "text-primary" : "text-[#1D1D1F]"
                  }`}
                >
                  {label}
                </span>

                <ChevronRight
                  className={`size-4 transition-all ${
                    isActive
                      ? "text-primary"
                      : "text-[#B4B4BA] group-hover:translate-x-0.5 group-hover:text-primary"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
