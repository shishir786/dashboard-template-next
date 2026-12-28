import { Store, TrendingDown, TrendingUp, Users, Wallet, Repeat } from "lucide-react";
import { CountingNumber } from "@/components/ui/CountingNumber";

// Sample data - replace with your API data
const stats = [
  { label: "Total Distributor", value: 7.8, decimals: 1, suffix: "k", change: 12.5, icon: Store },
  { label: "Total Employer", value: 249, change: 3.2, icon: Users },
  { label: "Total Revenue", value: 48250, prefix: "$", change: 8.1, icon: Wallet },
  { label: "Active Subscriptions", value: 1284, change: -2.4, icon: Repeat },
];

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, decimals = 0, prefix, suffix, change, icon: Icon }) => {
        const Trend = change < 0 ? TrendingDown : TrendingUp;
        return (
          <div
            key={label}
            className="bg-card rounded-lg border p-5 shadow-sm dark:border-[#F4B057]"
          >
            <div className="text-muted-foreground flex items-center justify-between text-sm font-medium">
              {label}
              <Icon className="h-5 w-5" aria-hidden />
            </div>
            <CountingNumber
              end={value}
              duration={1000}
              decimals={decimals}
              prefix={prefix}
              suffix={suffix}
              className="mt-2 block text-3xl font-bold text-[#0D2357] dark:text-white"
            />
            <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
              <Trend
                className={`h-4 w-4 ${change < 0 ? "text-destructive" : "text-green-600"}`}
                aria-hidden
              />
              {change > 0 ? "+" : ""}
              {change}% from last month
            </p>
          </div>
        );
      })}
    </div>
  );
}
