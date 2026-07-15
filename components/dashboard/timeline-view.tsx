"use client";

import { useEffect, useMemo, useState } from "react";
import { CircleCheckBig, Clock3, CalendarX2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ScheduleEvent } from "@/lib/types";
import type { DepartmentColor } from "@/lib/colors";
import { getDepartmentColor } from "@/lib/colors";
import {
  WEEKDAY_LABELS,
  groupByDate,
  toLocalISO,
} from "@/lib/schedule-utils";

interface TimelineViewProps {
  events: ScheduleEvent[];
  colorMap: Map<string, DepartmentColor>;
  onSelectEvent: (event: ScheduleEvent) => void;
}

export function TimelineView({
  events,
  colorMap,
  onSelectEvent,
}: TimelineViewProps) {
  const [todayISO, setTodayISO] = useState("");

  useEffect(() => {
    setTodayISO(toLocalISO(new Date()));
  }, []);

  const groups = useMemo(() => {
    const byDate = groupByDate(events);
    return Array.from(byDate.entries()).sort((a, b) =>
      a[0] < b[0] ? -1 : 1,
    );
  }, [events]);

  if (groups.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-card py-16 text-center ring-1 ring-foreground/10">
        <CalendarX2 className="size-8 text-muted-foreground" />
        <p className="text-sm font-medium">조건에 맞는 일정이 없습니다</p>
        <p className="text-xs text-muted-foreground">
          필터나 검색어를 조정해 보세요.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {groups.map(([date, dayEvents]) => {
        const [y, m, d] = date.split("-").map(Number);
        const weekday = new Date(y, m - 1, d).getDay();
        const isToday = date === todayISO;

        return (
          <div key={date} className="flex gap-3 sm:gap-4">
            <div className="flex w-12 shrink-0 flex-col items-center pt-1 sm:w-14">
              <span
                className={cn(
                  "flex size-9 flex-col items-center justify-center rounded-lg text-sm font-semibold tabular-nums sm:size-11",
                  isToday
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground",
                )}
              >
                {d}
              </span>
              <span
                className={cn(
                  "mt-1 text-[11px]",
                  weekday === 0 && "text-rose-500",
                  weekday === 6 && "text-blue-500",
                  weekday !== 0 && weekday !== 6 && "text-muted-foreground",
                )}
              >
                {WEEKDAY_LABELS[weekday]}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-2 border-l pb-2 pl-3 sm:pl-4">
              {dayEvents.map((event) => {
                const color = getDepartmentColor(event.department, colorMap);
                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => onSelectEvent(event)}
                    className={cn(
                      "group relative flex flex-col gap-1.5 rounded-lg bg-card p-3 text-left ring-1 ring-foreground/10 transition-all hover:ring-foreground/25",
                      event.completed && "opacity-70",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-3 bottom-3 -left-3 w-1 rounded-full sm:-left-4",
                        color.bar,
                      )}
                    />
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-medium tabular-nums text-muted-foreground">
                        <Clock3 className="size-3.5" />
                        {event.allDay ? "종일" : event.time}
                      </span>
                      <Badge
                        variant="secondary"
                        className={cn("border-0", color.badge)}
                      >
                        {event.department}
                      </Badge>
                      {event.completed ? (
                        <Badge className="ml-auto border-0 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                          <CircleCheckBig className="size-3" />
                          완료
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="ml-auto text-amber-600 dark:text-amber-400"
                        >
                          예정
                        </Badge>
                      )}
                    </div>
                    <p
                      className={cn(
                        "text-sm font-medium",
                        event.completed && "line-through",
                      )}
                    >
                      {event.title}
                    </p>
                    {event.note && (
                      <p className="text-xs text-muted-foreground">{event.note}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
