"use client";

import { useEffect, useMemo, useState } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
} from "date-fns";
import { CircleCheckBig } from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { ScheduleEvent } from "@/lib/types";
import type { DepartmentColor } from "@/lib/colors";
import { getDepartmentColor } from "@/lib/colors";
import {
  WEEKDAY_LABELS,
  groupByDate,
  toLocalISO,
} from "@/lib/schedule-utils";

interface CalendarViewProps {
  events: ScheduleEvent[];
  monthDate: Date;
  colorMap: Map<string, DepartmentColor>;
  onSelectEvent: (event: ScheduleEvent) => void;
}

const MAX_VISIBLE = 3;

export function CalendarView({
  events,
  monthDate,
  colorMap,
  onSelectEvent,
}: CalendarViewProps) {
  const [todayISO, setTodayISO] = useState("");

  useEffect(() => {
    setTodayISO(toLocalISO(new Date()));
  }, []);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(monthDate), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(monthDate), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [monthDate]);

  const eventsByDate = useMemo(() => groupByDate(events), [events]);

  return (
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="grid grid-cols-7 border-b bg-muted/40">
        {WEEKDAY_LABELS.map((label, index) => (
          <div
            key={label}
            className={cn(
              "py-2 text-center text-xs font-medium",
              index === 0 && "text-rose-500",
              index === 6 && "text-blue-500",
              index !== 0 && index !== 6 && "text-muted-foreground",
            )}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((day) => {
          const iso = toLocalISO(day);
          const inMonth = isSameMonth(day, monthDate);
          const isToday = iso === todayISO;
          const weekday = day.getDay();
          const dayEvents = eventsByDate.get(iso) ?? [];
          const visible = dayEvents.slice(0, MAX_VISIBLE);
          const hidden = dayEvents.slice(MAX_VISIBLE);

          return (
            <div
              key={iso}
              className={cn(
                "flex min-h-24 flex-col gap-1 border-r border-b p-1.5 last:border-r-0 sm:min-h-28",
                "[&:nth-child(7n)]:border-r-0",
                !inMonth && "bg-muted/30 text-muted-foreground/60",
                inMonth && (weekday === 0 || weekday === 6) && "bg-muted/20",
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full text-xs font-medium tabular-nums",
                    isToday && "bg-primary text-primary-foreground",
                    !isToday && inMonth && weekday === 0 && "text-rose-500",
                    !isToday && inMonth && weekday === 6 && "text-blue-500",
                    !inMonth && "text-muted-foreground/50",
                  )}
                >
                  {day.getDate()}
                </span>
                {dayEvents.length > 0 && (
                  <span className="text-[10px] tabular-nums text-muted-foreground">
                    {dayEvents.length}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                {visible.map((event) => (
                  <EventPill
                    key={event.id}
                    event={event}
                    colorMap={colorMap}
                    onSelect={onSelectEvent}
                  />
                ))}

                {hidden.length > 0 && (
                  <Popover>
                    <PopoverTrigger
                      className="rounded-md px-1.5 py-0.5 text-left text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted"
                    >
                      +{hidden.length}개 더
                    </PopoverTrigger>
                    <PopoverContent align="start" className="w-56 gap-1">
                      <p className="px-1 pb-1 text-xs font-medium text-muted-foreground">
                        {day.getMonth() + 1}월 {day.getDate()}일 일정
                      </p>
                      {dayEvents.map((event) => (
                        <EventPill
                          key={event.id}
                          event={event}
                          colorMap={colorMap}
                          onSelect={onSelectEvent}
                          showTime
                        />
                      ))}
                    </PopoverContent>
                  </Popover>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EventPill({
  event,
  colorMap,
  onSelect,
  showTime = false,
}: {
  event: ScheduleEvent;
  colorMap: Map<string, DepartmentColor>;
  onSelect: (event: ScheduleEvent) => void;
  showTime?: boolean;
}) {
  const color = getDepartmentColor(event.department, colorMap);
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      title={`${event.allDay ? "종일" : event.time} · ${event.title}`}
      className={cn(
        "flex w-full items-center gap-1 rounded-md border px-1.5 py-0.5 text-left text-[11px] leading-tight transition-all hover:brightness-105",
        color.pill,
        event.completed && "opacity-55",
      )}
    >
      {event.completed ? (
        <CircleCheckBig className="size-3 shrink-0" />
      ) : (
        <span className={cn("size-1.5 shrink-0 rounded-full", color.dot)} />
      )}
      {(showTime || event.allDay) && (
        <span className="shrink-0 font-medium tabular-nums opacity-80">
          {event.allDay ? "종일" : event.time}
        </span>
      )}
      <span className={cn("truncate", event.completed && "line-through")}>
        {event.title}
      </span>
    </button>
  );
}
