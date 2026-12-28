"use client";
import RecentUser from "@/components/RecentUser";
import { UserRatio } from "@/components/UserRatio";
import { Calendar } from "@/components/ui/calendar";
import { EarningChart } from "@/components/EarningChart";
import { OrdersChart } from "@/components/OrdersChart";
import { ProgressList } from "@/components/ProgressList";
import { StatCards } from "@/components/StatCards";
import React from "react";

// Sample data - replace with your API data
const salesByCategory = [
  { label: "Technology", percent: 46 },
  { label: "Fashion", percent: 28 },
  { label: "Home", percent: 17 },
  { label: "Other", percent: 9 },
];
const goals = [
  { label: "Revenue", percent: 82 },
  { label: "New users", percent: 64 },
  { label: "Orders", percent: 71 },
  { label: "Support tickets resolved", percent: 93 },
];

const Dashboard = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <div className="px-4 sm:px-0">
      <StatCards />

      {/* user ratio and calendar side-by-side */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto]">
        {/* Chart: flexible column */}
        <div className="h-[350px] w-full sm:h-[400px]">
          <UserRatio />
        </div>

        {/* Calendar: narrower column and padded card */}
        <div className="flex justify-center lg:justify-start">
          <div className="h-[350px] w-full sm:h-[400px] sm:w-[320px]">
            <div className="border-border bg-card h-full w-full overflow-hidden rounded-lg border p-3 sm:p-5 dark:border-[#F4B057]">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="bg-sidebar h-full w-full rounded-lg border"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="h-[400px]">
          <EarningChart />
        </div>
        <OrdersChart />
        <ProgressList
          title="Sales by Category"
          description="Share of this month's sales"
          items={salesByCategory}
        />
        <ProgressList title="Monthly Goals" description="Progress toward targets" items={goals} />
      </div>

      <div className="pt-5">
        <RecentUser />
      </div>
    </div>
  );
};

export default Dashboard;
