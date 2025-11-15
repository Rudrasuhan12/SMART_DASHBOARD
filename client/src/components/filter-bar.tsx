import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, RotateCcw } from "lucide-react";

interface FilterBarProps {
  onFilterChange?: (filters: FilterState) => void;
  districts?: string[];
  driveTypes?: string[];
  showDriveType?: boolean;
}

export interface FilterState {
  dateRange: string;
  district: string;
  driveType?: string;
}

export function FilterBar({ 
  onFilterChange, 
  districts = [], 
  driveTypes = [],
  showDriveType = true 
}: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({
    dateRange: "current-month",
    district: "all",
    driveType: "all",
  });

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleReset = () => {
    const resetFilters: FilterState = {
      dateRange: "current-month",
      district: "all",
      driveType: "all",
    };
    setFilters(resetFilters);
    onFilterChange?.(resetFilters);
  };

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-card rounded-md border border-card-border">
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Filter className="h-4 w-4" />
        <span>Filters</span>
      </div>

      <Select
        value={filters.dateRange}
        onValueChange={(value) => handleFilterChange("dateRange", value)}
      >
        <SelectTrigger className="w-48" data-testid="filter-date-range">
          <SelectValue placeholder="Date Range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="current-month">Current Month</SelectItem>
          <SelectItem value="last-month">Last Month</SelectItem>
          <SelectItem value="last-3-months">Last 3 Months</SelectItem>
          <SelectItem value="last-6-months">Last 6 Months</SelectItem>
          <SelectItem value="current-year">Current Year</SelectItem>
          <SelectItem value="last-year">Last Year</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.district}
        onValueChange={(value) => handleFilterChange("district", value)}
      >
        <SelectTrigger className="w-48" data-testid="filter-district">
          <SelectValue placeholder="All Districts" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Districts</SelectItem>
          {districts.map((district) => (
            <SelectItem key={district} value={district}>
              {district}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {showDriveType && (
        <Select
          value={filters.driveType}
          onValueChange={(value) => handleFilterChange("driveType", value)}
        >
          <SelectTrigger className="w-48" data-testid="filter-drive-type">
            <SelectValue placeholder="All Drive Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Drive Types</SelectItem>
            {driveTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      <Button
        variant="outline"
        size="sm"
        onClick={handleReset}
        className="ml-auto"
        data-testid="button-reset-filters"
      >
        <RotateCcw className="h-4 w-4 mr-2" />
        Reset
      </Button>
    </div>
  );
}
