"use client";

import { useMemo, useState } from "react";
import { CalendarDays, ListChecks } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SummaryCards } from "./summary-cards";
import { Filters, type StatusFilter } from "./filters";
import { DepartmentLegend } from "./department-legend";
import { CalendarView } from "./calendar-view";
import { TimelineView } from "./timeline-view";
import { EventDialog } from "./event-dialog";

import type { ScheduleEvent } from "@/lib/types";
import { buildDepartmentColorMap } from "@/lib/colors";
import {
  computeStats,
  getDepartments,
  getReferenceMonth,
} from "@/lib/schedule-utils";

interface DashboardClientProps {
  events: ScheduleEvent[];
}

export function DashboardClient({ events }: DashboardClientProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [selectedDepartments, setSelectedDepartments] = useState<Set<string>>(
    new Set(),
  );
  const [activeTab, setActiveTab] = useState("calendar");
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);

  const colorMap = useMemo(
    () => buildDepartmentColorMap(events.map((e) => e.department)),
    [events],
  );
  const monthDate = useMemo(() => getReferenceMonth(events), [events]);

  const departmentsWithCount = useMemo(() => {
    const counts = new Map<string, number>();
    for (const event of events) {
      counts.set(event.department, (counts.get(event.department) ?? 0) + 1);
    }
    return getDepartments(events).map((name) => ({
      name,
      count: counts.get(name) ?? 0,
    }));
  }, [events]);

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return events.filter((event) => {
      if (status === "completed" && !event.completed) return false;
      if (status === "pending" && event.completed) return false;
      if (selectedDepartments.size > 0 && !selectedDepartments.has(event.department))
        return false;
      if (query) {
        const haystack =
          `${event.title} ${event.department} ${event.note} ${event.dayOfWeek}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [events, status, selectedDepartments, search]);

  const stats = useMemo(() => computeStats(filteredEvents), [filteredEvents]);

  const toggleDepartment = (department: string) => {
    setSelectedDepartments((prev) => {
      const next = new Set(prev);
      if (next.has(department)) next.delete(department);
      else next.add(department);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <SummaryCards stats={stats} />

      <div className="flex flex-col gap-3 rounded-xl bg-card p-3 ring-1 ring-foreground/10 sm:p-4">
        <Filters
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
        />
        <div className="h-px bg-border" />
        <DepartmentLegend
          departments={departmentsWithCount}
          colorMap={colorMap}
          selected={selectedDepartments}
          onToggle={toggleDepartment}
          onReset={() => setSelectedDepartments(new Set())}
        />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="gap-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="calendar">
              <CalendarDays />
              달력
            </TabsTrigger>
            <TabsTrigger value="timeline">
              <ListChecks />
              타임라인
            </TabsTrigger>
          </TabsList>
          <span className="text-xs text-muted-foreground">
            {filteredEvents.length}건 표시 중
          </span>
        </div>

        <TabsContent value="calendar">
          <CalendarView
            events={filteredEvents}
            monthDate={monthDate}
            colorMap={colorMap}
            onSelectEvent={setSelectedEvent}
          />
        </TabsContent>

        <TabsContent value="timeline">
          <TimelineView
            events={filteredEvents}
            colorMap={colorMap}
            onSelectEvent={setSelectedEvent}
          />
        </TabsContent>
      </Tabs>

      <EventDialog
        event={selectedEvent}
        colorMap={colorMap}
        onOpenChange={(open) => {
          if (!open) setSelectedEvent(null);
        }}
      />
    </div>
  );
}
