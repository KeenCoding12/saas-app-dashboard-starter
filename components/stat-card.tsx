import React from "react";
import { Card } from "./ui/card";
import { StateCardProps } from "@/types/types";

export default function StatCard({
  title,
  value,
  change,
  positive = true,
  icon: Icon,
  iconClr,
  iconBg,
}: StateCardProps) {
  return <Card></Card>;
}
