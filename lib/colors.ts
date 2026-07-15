export interface DepartmentColor {
  /** 작은 원형 마커 배경 */
  dot: string;
  /** 달력 셀 안의 일정 pill (배경 + 글자 + 테두리) */
  pill: string;
  /** 뱃지/범례용 소프트 배경 */
  badge: string;
  /** 타임라인 좌측 강조 바 */
  bar: string;
}

/**
 * 부서 구분용 카테고리 팔레트. Tailwind가 클래스를 트리셰이킹하지 않도록
 * 모든 클래스 문자열을 리터럴로 명시해 둔다.
 */
const PALETTE: DepartmentColor[] = [
  {
    dot: "bg-blue-500",
    pill: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-900",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-200",
    bar: "bg-blue-500",
  },
  {
    dot: "bg-emerald-500",
    pill: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-900",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200",
    bar: "bg-emerald-500",
  },
  {
    dot: "bg-violet-500",
    pill: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-200 dark:border-violet-900",
    badge: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-200",
    bar: "bg-violet-500",
  },
  {
    dot: "bg-amber-500",
    pill: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-900",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-200",
    bar: "bg-amber-500",
  },
  {
    dot: "bg-rose-500",
    pill: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-900",
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-200",
    bar: "bg-rose-500",
  },
  {
    dot: "bg-cyan-500",
    pill: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-200 dark:border-cyan-900",
    badge: "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-200",
    bar: "bg-cyan-500",
  },
  {
    dot: "bg-indigo-500",
    pill: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-900",
    badge: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200",
    bar: "bg-indigo-500",
  },
  {
    dot: "bg-teal-500",
    pill: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-900",
    badge: "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-200",
    bar: "bg-teal-500",
  },
  {
    dot: "bg-pink-500",
    pill: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/60 dark:text-pink-200 dark:border-pink-900",
    badge: "bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-200",
    bar: "bg-pink-500",
  },
  {
    dot: "bg-lime-500",
    pill: "bg-lime-50 text-lime-700 border-lime-200 dark:bg-lime-950/60 dark:text-lime-200 dark:border-lime-900",
    badge: "bg-lime-100 text-lime-700 dark:bg-lime-950 dark:text-lime-200",
    bar: "bg-lime-500",
  },
  {
    dot: "bg-fuchsia-500",
    pill: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-950/60 dark:text-fuchsia-200 dark:border-fuchsia-900",
    badge: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-950 dark:text-fuchsia-200",
    bar: "bg-fuchsia-500",
  },
  {
    dot: "bg-sky-500",
    pill: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-900",
    badge: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-200",
    bar: "bg-sky-500",
  },
];

const NEUTRAL: DepartmentColor = {
  dot: "bg-muted-foreground",
  pill: "bg-muted text-muted-foreground border-border",
  badge: "bg-muted text-muted-foreground",
  bar: "bg-muted-foreground",
};

/** 휴일/미지정 등 색을 부여하지 않는 특수 부서 */
const NEUTRAL_DEPARTMENTS = new Set(["-", "", "미지정", "나"]);

/**
 * 부서명 목록을 받아 각 부서에 고정된 색상을 매핑한다.
 * (정렬된 순서 기준으로 팔레트를 순환 배정하여 렌더링 간 일관성을 유지)
 */
export function buildDepartmentColorMap(
  departments: string[],
): Map<string, DepartmentColor> {
  const unique = Array.from(new Set(departments))
    .filter((d) => !NEUTRAL_DEPARTMENTS.has(d))
    .sort((a, b) => a.localeCompare(b, "ko"));

  const map = new Map<string, DepartmentColor>();
  unique.forEach((dept, index) => {
    map.set(dept, PALETTE[index % PALETTE.length]);
  });
  return map;
}

export function getDepartmentColor(
  department: string,
  map: Map<string, DepartmentColor>,
): DepartmentColor {
  return map.get(department) ?? NEUTRAL;
}
