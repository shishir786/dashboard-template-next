"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Sample data - replace with your API data
const data = [
  { month: "Jul", online: 320, store: 180 },
  { month: "Aug", online: 280, store: 210 },
  { month: "Sep", online: 360, store: 190 },
  { month: "Oct", online: 410, store: 230 },
  { month: "Nov", online: 390, store: 260 },
  { month: "Dec", online: 470, store: 290 },
];

const config = {
  online: { label: "Online", theme: { light: "#f54900", dark: "#3b6ef6" } },
  store: { label: "In store", theme: { light: "#009689", dark: "#009966" } },
} satisfies ChartConfig;

export function OrdersChart() {
  return (
    <Card className="h-full dark:border-[#F4B057]">
      <CardHeader>
        <CardTitle>Orders by Channel</CardTitle>
        <CardDescription>Last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-[280px] w-full">
          <BarChart accessibilityLayer data={data} barGap={2}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} width={36} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="online" fill="var(--color-online)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="store" fill="var(--color-store)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
