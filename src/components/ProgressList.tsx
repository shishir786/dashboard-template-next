import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ProgressListProps = {
  title: string;
  description: string;
  items: { label: string; percent: number }[];
};

export function ProgressList({ title, description, items }: ProgressListProps) {
  return (
    <Card className="h-full dark:border-[#F4B057]">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {items.map(({ label, percent }) => (
          <div key={label}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span>{label}</span>
              <span className="text-muted-foreground tabular-nums">{percent}%</span>
            </div>
            <div
              role="progressbar"
              aria-label={label}
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="bg-muted h-2 overflow-hidden rounded-full"
            >
              <div
                className="h-full rounded-full bg-(--chart-1)"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
