import { CalendarRange, ExternalLink, TriangleAlert } from "lucide-react";

import { getSchedule, SHEET_TITLE, SHEET_VIEW_URL } from "@/lib/sheet";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import type { ScheduleEvent } from "@/lib/types";

export default async function Home() {
  let events: ScheduleEvent[] = [];
  let error: string | null = null;

  try {
    events = await getSchedule();
  } catch (e) {
    error = e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.";
  }

  return (
    <div className="min-h-full bg-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-8">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CalendarRange className="size-6" />
            </span>
            <div className="flex flex-col">
              <h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                {SHEET_TITLE}
              </h1>
              <p className="text-sm text-muted-foreground">
                일정을 달력·타임라인으로 한눈에 확인하세요.
              </p>
            </div>
          </div>
          <a
            href={SHEET_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-fit items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            원본 시트
            <ExternalLink className="size-3.5" />
          </a>
        </header>

        {error ? (
          <div className="flex flex-col items-center gap-2 rounded-xl bg-card py-16 text-center ring-1 ring-foreground/10">
            <TriangleAlert className="size-8 text-destructive" />
            <p className="text-sm font-medium">일정을 불러오지 못했습니다</p>
            <p className="max-w-md text-xs text-muted-foreground">{error}</p>
          </div>
        ) : (
          <DashboardClient events={events} />
        )}

        <footer className="pt-2 text-center text-xs text-muted-foreground">
          데이터는 Google Sheets에서 5분마다 자동 갱신됩니다.
        </footer>
      </div>
    </div>
  );
}
