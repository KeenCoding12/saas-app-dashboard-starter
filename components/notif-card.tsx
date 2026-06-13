import React from "react";
import { Card, CardContent } from "./ui/card";
import { notifications } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import {
  RiMoneyDollarCircleLine,
  RiAlertLine,
  RiUserLine,
  RiSettings3Line,
} from "@remixicon/react";

const typeConfig: Record<
  string,
  { icon: React.ElementType; color: string; bg: string }
> = {
  payment: {
    icon: RiMoneyDollarCircleLine,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  alert: { icon: RiAlertLine, color: "text-amber-600", bg: "bg-amber-50" },
  user: { icon: RiUserLine, color: "text-violet-600", bg: "bg-violet-50" },
  system: { icon: RiSettings3Line, color: "text-sky-600", bg: "bg-sky-50" },
};
export default function NotifCard({
  n,
  unread,
}: {
  n: (typeof notifications)[0];
  unread: boolean;
}) {
  const cfg = typeConfig[n.type] ?? typeConfig.system;
  const Icon = cfg.icon;
  return <Card></Card>;
}
