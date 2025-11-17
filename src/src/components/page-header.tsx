//import { useState } from "react";
import { Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";

interface PageHeaderProps {
  title: string;
  showPeriodPicker?: boolean;
  startDate?: string;
  endDate?: string;
  onStartDateChange?: (date: string) => void;
  onEndDateChange?: (date: string) => void;
}

export function PageHeader({
  title,
  showPeriodPicker = true,

  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: PageHeaderProps) {
  
  //const [startDate, setStartDate] = useState("");
  //const [endDate, setEndDate] = useState("");

  return (
    <div className="mb-6 sm:mb-8">
      <h2 className="text-2xl sm:text-3xl text-foreground font-bold mb-4 sm:mb-6">
        {title}
      </h2>

      {showPeriodPicker && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <label className="text-sm font-medium text-foreground">
              Período:
            </label>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <Input
              type="date"
              value={startDate}
              onChange={(e) => onStartDateChange?.(e.target.value)}
              className="w-full sm:w-auto"
            />
            <span className="text-muted-foreground hidden sm:inline">até</span>
            <Input
              type="date"
              value={endDate}
              onChange={(e) => onEndDateChange?.(e.target.value)}
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
