import { CalendarDays, CircleCheckBig, Clock3, Building2 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { ScheduleStats } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SummaryCardsProps {
  stats: ScheduleStats;
}

export function SummaryCards({ stats }: SummaryCardsProps) {
  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const items = [
    {
      label: "전체 일정",
      value: stats.total,
      suffix: "건",
      icon: CalendarDays,
      accent: "text-primary",
      chip: "bg-primary/10 text-primary",
      hint: "이번 달 등록된 일정",
    },
    {
      label: "완료",
      value: stats.completed,
      suffix: "건",
      icon: CircleCheckBig,
      accent: "text-emerald-600 dark:text-emerald-400",
      chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      hint: `완료율 ${completionRate}%`,
    },
    {
      label: "예정",
      value: stats.pending,
      suffix: "건",
      icon: Clock3,
      accent: "text-amber-600 dark:text-amber-400",
      chip: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      hint: "아직 진행 전인 일정",
    },
    {
      label: "담당 부서",
      value: stats.departments,
      suffix: "곳",
      icon: Building2,
      accent: "text-violet-600 dark:text-violet-400",
      chip: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
      hint: "일정에 참여하는 부서",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.label} size="sm">
            <CardContent className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  {item.label}
                </span>
                <span className="flex items-baseline gap-1">
                  <span className={cn("text-2xl font-semibold tabular-nums", item.accent)}>
                    {item.value}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.suffix}</span>
                </span>
                <span className="text-[11px] text-muted-foreground">{item.hint}</span>
              </div>
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-lg",
                  item.chip,
                )}
              >
                <Icon className="size-4" />
              </span>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
