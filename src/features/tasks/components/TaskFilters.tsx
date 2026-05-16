import { useState, useEffect } from "react";
import { useTaskStore } from "../store/useTaskStore";
import { useDebounce } from "../hooks/useDebounce";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, LayoutList, LayoutGrid, ArrowUpDown } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Badge } from "@/components/ui/badge";

export function TaskFilters() {
  const { filters, sort, viewMode, setFilters, setSort, setViewMode } = useTaskStore();
  const [searchValue, setSearchValue] = useState(filters.search);
  const debouncedSearch = useDebounce(searchValue, 300);

  useEffect(() => {
    setFilters({ search: debouncedSearch });
  }, [debouncedSearch, setFilters]);

  const toggleSortDirection = () => {
    setSort({ direction: sort.direction === "asc" ? "desc" : "asc" });
  };

  return (
    <div className="flex flex-col gap-4 w-full bg-card p-4 rounded-lg border shadow-sm">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-9 w-full bg-secondary/50 border-secondary focus-visible:bg-background"
            data-testid="input-search-tasks"
          />
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-2 sm:pb-0">
          <Select
            value={filters.status}
            onValueChange={(val: any) => setFilters({ status: val })}
          >
            <SelectTrigger className="w-[130px] flex-none bg-secondary/50">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.priority}
            onValueChange={(val: any) => setFilters({ priority: val })}
          >
            <SelectTrigger className="w-[130px] flex-none bg-secondary/50">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>

          <div className="h-8 w-px bg-border hidden sm:block"></div>

          <div className="flex items-center gap-1 flex-none bg-secondary/50 rounded-md p-1 border border-secondary">
            <Select
              value={sort.by}
              onValueChange={(val: any) => setSort({ by: val })}
            >
              <SelectTrigger className="w-[130px] h-8 border-0 shadow-none focus:ring-0 bg-transparent">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="createdAt">Created</SelectItem>
                <SelectItem value="dueDate">Due Date</SelectItem>
                <SelectItem value="priority">Priority</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 hover:bg-background"
              onClick={toggleSortDirection}
              title={`Sort ${sort.direction === "asc" ? "Ascending" : "Descending"}`}
            >
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </div>

          <div className="h-8 w-px bg-border hidden sm:block"></div>

          <ToggleGroup
            type="single"
            value={viewMode}
            onValueChange={(val: any) => val && setViewMode(val)}
            className="flex-none bg-secondary/50 rounded-md p-1 border border-secondary"
          >
            <ToggleGroupItem value="list" aria-label="List view" className="h-8 w-8 px-0" data-testid="toggle-view-list">
              <LayoutList className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="card" aria-label="Grid view" className="h-8 w-8 px-0" data-testid="toggle-view-card">
              <LayoutGrid className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
      
      {/* Active filters display */}
      {(filters.status !== "all" || filters.priority !== "all" || filters.search) && (
        <div className="flex flex-wrap gap-2 pt-2 border-t mt-1">
          <span className="text-xs text-muted-foreground flex items-center mr-1">Active filters:</span>
          {filters.search && (
            <Badge variant="secondary" className="text-xs font-normal flex items-center gap-1 rounded-full px-2 py-0.5">
              Search: {filters.search}
            </Badge>
          )}
          {filters.status !== "all" && (
            <Badge variant="secondary" className="text-xs font-normal flex items-center gap-1 rounded-full px-2 py-0.5 capitalize">
              Status: {filters.status}
            </Badge>
          )}
          {filters.priority !== "all" && (
            <Badge variant="secondary" className="text-xs font-normal flex items-center gap-1 rounded-full px-2 py-0.5 capitalize">
              Priority: {filters.priority}
            </Badge>
          )}
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-5 text-xs text-muted-foreground hover:text-foreground px-2 py-0 ml-auto"
            onClick={() => {
              setSearchValue("");
              setFilters({ status: "all", priority: "all", search: "" });
            }}
          >
            Clear All
          </Button>
        </div>
      )}
    </div>
  );
}
