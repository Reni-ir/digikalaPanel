import { Bell, Clock, Gift, Heart, House, LogOut, MessageCircle, ShoppingBag, Signpost, Sparkles, UserRound } from "lucide-react";

export const SIDEBAR_ITEM = [
  {
    id: "overview",
    title: "خلاصه فعالیت ها",
    icon: House,
    href: "/profile",
  },
  {
    id: "plus",
    title: "پلاس",
    icon: Sparkles,
    href: "/profile/plus",
  },
  {
    id: "orders",
    title: "سفارش ها",
    icon: ShoppingBag,
    href: "/profile/orders",
  },
  {
    id: "lists",
    title: "لیست های من",
    icon: Heart,
    href: "/profile/lists",
  },
  {
    id: "comments",
    title: "دیدگاه ها و پرسش ها",
    icon: MessageCircle,
    href: "/profile/comments",
  },
  {
    id: "addresses",
    title: "آدرس ها",
    icon: Signpost,
    href: "/profile/addresses",
  },
  {
    id: "giftCards",
    title: "کارت های هدیه",
    icon: Gift,
    href: "/profile/gift-cards",
  },
  {
    id: "messages",
    title: "پیام ها",
    icon: Bell,
    href: "/profile/messages",
  },
  {
    id: "recentViews",
    title: "بازدیدهای اخیر",
    icon: Clock,
    href: "/profile/recent-views",
  },
  {
    id: "personalInfo",
    title: "اطلاعات حساب کاربری",
    icon: UserRound,
    href: "/profile/personal-info",
  },
  {
    id: "logout",
    title: "خروج از حساب کاربری",
    icon: LogOut,
    href: "/logout",
  },
] as const;
