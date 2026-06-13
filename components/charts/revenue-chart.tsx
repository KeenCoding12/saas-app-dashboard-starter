"use client";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartLegend,
  ChartTooltipContent,
  ChartLegendContent,
} from "@/components/ui/chart";
import { revenueData } from "@/data/mock-data";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
  CardDescription,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";

const chartCofig = {
  revenue: { label: "Revenue", color: "#7c3aed" },
  expenses: { label: "Expenses", color: "#6366f1" },
} satisfies ChartConfig;

export default function RevenueChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
        <CardDescription>Monthly reveneu vs expenses</CardDescription>
        <CardAction>
          <Badge variant={"secondary"} className="text-xs">
            2026
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartCofig} className="h-64 w-full">
          <AreaChart
            data={revenueData}
            margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset={"5%"} stopColor="#7c3aed" stopOpacity={0.15} />
                <stop offset={"95%"} stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset={"5%"} stopColor="#6366f1" stopOpacity={0.1} />
                <stop offset={"95%"} stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray={"3 3"} vertical={false} />
            <XAxis
              dataKey={"month"}
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v / 1000}k`}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value) => `$${Number(value).toLocaleString()}`}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              type="monotone"
              dataKey={"revenue"}
              stroke="#7c3aed"
              fill="url(#colorRevenue)"
            />
            <Area
              type="monotone"
              dataKey={"expenses"}
              stroke="#6366f1"
              fill="url(#colorExpenses)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
