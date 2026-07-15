"use client";

import { Search, X, ListChecks, CircleCheckBig, Clock3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type StatusFilter = "all" | "completed" | "pending";

interface FiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
}

const STATUS_OPTIONS: {
  value: StatusFilter;
  label: string;
  icon: typeof ListChecks;
}[] = [
  { value: "all", label: "전체", icon: ListChecks },
  { value: "completed", label: "완료", icon: CircleCheckBig },
  { value: "pending", label: "예정", icon: Clock3 },
];

export function Filters({
  search,
  onSearchChange,
  status,
  onStatusChange,
}: FiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="일정·부서·비고 검색"
          className="h-8 pl-8"
        />
        {search && (
          <Button
            variant="ghost"
            size="icon-xs"
            className="absolute top-1/2 right-1 -translate-y-1/2"
            onClick={() => onSearchChange("")}
            aria-label="검색 지우기"
          >
            <X />
          </Button>
        )}
      </div>

      <div className="inline-flex items-center gap-1 rounded-lg bg-muted p-[3px]">
        {STATUS_OPTIONS.map((option) => {
          const Icon = option.icon;
          const active = status === option.value;
          return (
            <Button
              key={option.value}
              variant="ghost"
              size="sm"
              onClick={() => onStatusChange(option.value)}
              className={cn(
                "gap-1.5",
                active
                  ? "bg-background text-foreground shadow-sm hover:bg-background"
                  : "text-muted-foreground",
              )}
            >
              <Icon />
              {option.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
