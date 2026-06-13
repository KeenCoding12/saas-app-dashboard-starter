import React from "react";
import { Card } from "./ui/card";

const statusVariant: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-50",
  pending: "bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-50",
  overdue: "bg-red-50 text-red-500 border-red-100 hover:bg-red-50",
};

export default function RecentOrderTable() {
  return <Card></Card>;
}
