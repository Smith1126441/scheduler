"use client";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type { DepartmentColor } from "@/lib/colors";

interface DepartmentLegendProps {
  departments: { name: string; count: number }[];
  colorMap: Map<string, DepartmentColor>;
  selected: Set<string>;
  onToggle: (department: string) => void;
  onReset: () => void;
}

export function DepartmentLegend({
  departments,
  colorMap,
  selected,
  onToggle,
  onReset,
}: DepartmentLegendProps) {
  const hasSelection = selected.size > 0;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={onReset}
        className={cn(
          "inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-colors",
          !hasSelection
            ? "border-transparent bg-foreground text-background"
            : "border-border bg-background text-muted-foreground hover:bg-muted",
        )}
      >
        전체 부서
      </button>

      {departments.map(({ name, count }) => {
        const color = colorMap.get(name);
        const active = selected.has(name);
        return (
          <button
            key={name}
            type="button"
            onClick={() => onToggle(name)}
            className={cn(
              "inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-colors",
              active
                ? "border-foreground/20 bg-muted text-foreground"
                : "border-border bg-background text-muted-foreground hover:bg-muted/60",
            )}
          >
            <span
              className={cn(
                "size-2 shrink-0 rounded-full",
                color?.dot ?? "bg-muted-foreground",
              )}
            />
            {name}
            <span className="tabular-nums text-muted-foreground/80">{count}</span>
            {active && <Check className="size-3" />}
          </button>
        );
      })}
    </div>
  );
}
