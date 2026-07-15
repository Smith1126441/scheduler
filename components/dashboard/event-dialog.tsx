"use client";

import {
  Clock3,
  Building2,
  CircleCheckBig,
  Clock,
  StickyNote,
  CalendarDays,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ScheduleEvent } from "@/lib/types";
import type { DepartmentColor } from "@/lib/colors";
import { getDepartmentColor } from "@/lib/colors";
import { formatKoreanDate } from "@/lib/schedule-utils";

interface EventDialogProps {
  event: ScheduleEvent | null;
  colorMap: Map<string, DepartmentColor>;
  onOpenChange: (open: boolean) => void;
}

export function EventDialog({ event, colorMap, onOpenChange }: EventDialogProps) {
  const color = event ? getDepartmentColor(event.department, colorMap) : null;

  return (
    <Dialog open={event !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {event && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2">
                <span className={cn("size-2.5 rounded-full", color?.dot)} />
                <Badge variant="secondary" className={cn("border-0", color?.badge)}>
                  {event.department}
                </Badge>
                {event.completed ? (
                  <Badge className="border-0 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <CircleCheckBig className="size-3" />
                    완료
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-amber-600 dark:text-amber-400">
                    <Clock className="size-3" />
                    예정
                  </Badge>
                )}
              </div>
              <DialogTitle className="text-lg leading-snug">{event.title}</DialogTitle>
              <DialogDescription className="sr-only">
                일정 상세 정보
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col gap-3 text-sm">
              <DetailRow icon={CalendarDays} label="날짜">
                {formatKoreanDate(event.date)}
              </DetailRow>
              <DetailRow icon={Clock3} label="시간">
                {event.allDay ? "종일" : event.time}
              </DetailRow>
              <DetailRow icon={Building2} label="담당">
                {event.department}
              </DetailRow>
              {event.note && (
                <DetailRow icon={StickyNote} label="비고">
                  {event.note}
                </DetailRow>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function DetailRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Clock3;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex w-16 shrink-0 items-center gap-1.5 text-muted-foreground">
        <Icon className="size-4" />
        {label}
      </span>
      <span className="flex-1 font-medium text-foreground">{children}</span>
    </div>
  );
}
