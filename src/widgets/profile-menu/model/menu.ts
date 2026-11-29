import {
  Heart,
  MapPin,
  ReceiptText,
  SunMoon,
  type LucideIcon,
} from "lucide-react";

export type ProfileMenuItem = {
  id: string;
  label: string;
  link: string;
  icon: LucideIcon;
};

export const profileMenu: ProfileMenuItem[] = [
  {
    id: "history",
    label: "История заказов",
    link: "/profile/history",
    icon: ReceiptText,
  },
  {
    id: "favorite",
    label: "Избранные товары",
    link: "/profile/favorite",
    icon: Heart,
  },
  {
    id: "address",
    label: "Адрес доставки",
    link: "/profile/address",
    icon: MapPin,
  },
  {
    id: "settings",
    label: "Настройки",
    link: "/profile/settings",
    icon: SunMoon,
  },
];
