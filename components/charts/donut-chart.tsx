"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardTitle,
  CardHeader,
  CardDescription,
} from "../ui/card";
import { trafficData } from "@/data/mock-data";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../ui/chart";
const chartConfig = Object.fromEntries(
  trafficData.map((d) => [
    d.name.toLowerCase(),
    { label: d.name, color: d.fill },
  ]),
) satisfies ChartConfig;
import { PieChart, Pie } from "recharts";

export default function DonutChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Traffic Source</CardTitle>
        <CardDescription>Where your users come from</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-40 w-full">
          <PieChart>
            <Pie
              data={trafficData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={72}
              paddingAngle={3}
              dataKey={"value"}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent formatter={(value) => `${value}%`} />
              }
            />
          </PieChart>
        </ChartContainer>
        {/* Card footer */}
        <div className="space-y-2 mt-2">
          {trafficData.map((item) => (
            <div
              className="flex items-center justify-between text-xs"
              key={item.name}
            >
              {/* wrapper */}
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 block rounded-full"
                  style={{ backgroundColor: item.fill }}
                />
                <span className="text-muted-foreground">{item.name}</span>
              </div>
              {/* percent */}
              <span className="font-semibold">{item.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
