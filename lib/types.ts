export interface ScheduleEvent {
  id: string;
  /** ISO date, e.g. "2025-12-01" */
  date: string;
  /** 요일, e.g. "월요일" */
  dayOfWeek: string;
  /** 원본 시간 문자열, e.g. "10:00" | "종일" */
  time: string;
  /** 시간이 "종일"인 경우 true */
  allDay: boolean;
  /** 주요 일정/내용 */
  title: string;
  /** 담당 부서 */
  department: string;
  /** 진행 상태 (완료 여부) */
  completed: boolean;
  /** 비고 */
  note: string;
}

export interface ScheduleStats {
  total: number;
  completed: number;
  pending: number;
  departments: number;
}
