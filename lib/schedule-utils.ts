import type { ScheduleEvent, ScheduleStats } from "./types";

export const WEEKDAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"];

export function computeStats(events: ScheduleEvent[]): ScheduleStats {
  const completed = events.filter((e) => e.completed).length;
  const departments = new Set(
    events.map((e) => e.department).filter((d) => d && d !== "-" && d !== "미지정"),
  );
  return {
    total: events.length,
    completed,
    pending: events.length - completed,
    departments: departments.size,
  };
}

export function getDepartments(events: ScheduleEvent[]): string[] {
  return Array.from(new Set(events.map((e) => e.department)))
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, "ko"));
}

/** 날짜별로 그룹화된 Map<ISO date, events> */
export function groupByDate(events: ScheduleEvent[]): Map<string, ScheduleEvent[]> {
  const map = new Map<string, ScheduleEvent[]>();
  for (const event of events) {
    const list = map.get(event.date) ?? [];
    list.push(event);
    map.set(event.date, list);
  }
  return map;
}

/** 데이터에서 대표 월(첫 일정 기준)을 구한다. 없으면 2025-12. */
export function getReferenceMonth(events: ScheduleEvent[]): Date {
  const first = events[0]?.date;
  if (first) {
    const [y, m] = first.split("-").map(Number);
    return new Date(y, m - 1, 1);
  }
  return new Date(2025, 11, 1);
}

export function formatKoreanDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const weekday = WEEKDAY_LABELS[date.getDay()];
  return `${y}년 ${m}월 ${d}일 (${weekday})`;
}

export function formatShortDate(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}월 ${d}일`;
}

export function toLocalISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
