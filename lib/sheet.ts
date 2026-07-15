import Papa from "papaparse";
import type { ScheduleEvent } from "./types";

const SPREADSHEET_ID = "1P--wtuvsTjwTc4ry_fk7GSQmgqqXL9QSUF0ZHNBtw24";
const GID = "0";

export const SHEET_TITLE = "2025년 12월 골든래빗 일정";
export const SHEET_VIEW_URL = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/edit?gid=${GID}`;
const SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/export?format=csv&gid=${GID}`;

/** "2025. 12. 1" 형태를 ISO "2025-12-01"로 정규화 */
function normalizeDate(raw: string): string | null {
  const match = raw.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
  if (!match) return null;
  const [, year, month, day] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

function toBool(raw: string): boolean {
  return /^\s*(true|1|y|yes|완료|o)\s*$/i.test(raw);
}

/**
 * Google Sheets를 CSV로 실시간 fetch하여 일정 목록을 반환한다.
 * 5분 단위로 재검증(revalidate)하여 시트 수정이 자동 반영되도록 한다.
 */
export async function getSchedule(): Promise<ScheduleEvent[]> {
  const res = await fetch(SHEET_CSV_URL, {
    next: { revalidate: 300 },
    headers: { "user-agent": "Mozilla/5.0" },
  });

  if (!res.ok) {
    throw new Error(`시트를 불러오지 못했습니다 (HTTP ${res.status}). 시트 공유 설정을 확인하세요.`);
  }

  const csv = await res.text();
  const parsed = Papa.parse<string[]>(csv, { skipEmptyLines: true });
  const rows = parsed.data;

  const events: ScheduleEvent[] = [];

  // 첫 행은 헤더이므로 건너뛴다.
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i] ?? [];
    const [dateRaw, dayOfWeek, time, title, department, status, note] = row.map(
      (cell) => (cell ?? "").trim(),
    );

    const date = normalizeDate(dateRaw);
    if (!date || !title) continue;

    events.push({
      id: `evt-${i}`,
      date,
      dayOfWeek: dayOfWeek || "",
      time: time || "미정",
      allDay: /종일/.test(time),
      title,
      department: department || "미지정",
      completed: toBool(status),
      note,
    });
  }

  events.sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return a.time.localeCompare(b.time, "ko");
  });

  return events;
}
