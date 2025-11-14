import { useState } from "react";
import { Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";

interface PageHeaderProps {
  title: string;
  showPeriodPicker?: boolean;
}

export function PageHeader({
  title,
  showPeriodPicker = true,
}: PageHeaderProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  return (
    <div className="mb-8">
      <h2 className="text-3xl text-foreground font-bold mb-6">{title}</h2>

      {showPeriodPicker && (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <label className="text-sm font-medium text-foreground">
              Período:
            </label>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-auto"
            />
            <span className="text-muted-foreground">até</span>
            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
