import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, BookOpen, ChevronLeft, RefreshCw, Share2 } from "lucide-react";
import { Course, Unit } from "@/lib/mockData";

interface CourseLayoutProps {
  course: Course;
  children: React.ReactNode;
  activeUnitId?: string;
  onUnitSelect: (unitId: string) => void;
  isUpdating?: boolean;
  onUpdate?: () => void;
}

export const CourseLayout: React.FC<CourseLayoutProps> = ({
  course,
  children,
  activeUnitId,
  onUnitSelect,
  isUpdating,
  onUpdate,
}) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/">
          <Button variant="ghost" className="pl-0 -ml-4 hover:bg-transparent text-muted-foreground hover:text-foreground mb-4">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
        <h1 className="text-xl font-serif font-bold leading-tight text-sidebar-foreground">
          {course.title}
        </h1>
        <div className="mt-4 flex gap-2">
            <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start text-xs"
                onClick={onUpdate}
                disabled={isUpdating}
            >
                <RefreshCw className={cn("w-3 h-3 mr-2", isUpdating && "animate-spin")} />
                {isUpdating ? "Updating..." : "Update Source"}
            </Button>
            <Button variant="ghost" size="icon" className="shrink-0 h-8 w-8">
                <Share2 className="w-3 h-3" />
            </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 py-4">
        <div className="px-4 space-y-1">
          {course.units.map((unit, index) => (
            <button
              key={unit.id}
              onClick={() => {
                onUnitSelect(unit.id);
                setIsMobileNavOpen(false);
              }}
              className={cn(
                "w-full flex items-start text-left px-3 py-3 rounded-md transition-all duration-200 group",
                activeUnitId === unit.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "hover:bg-sidebar-accent/50 text-muted-foreground hover:text-foreground"
              )}
            >
              <div
                className={cn(
                  "mr-3 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border shrink-0 transition-colors",
                  activeUnitId === unit.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted-foreground/30 bg-background text-muted-foreground group-hover:border-primary/50"
                )}
              >
                {index + 1}
              </div>
              <span className="text-sm font-medium leading-normal line-clamp-2">
                {unit.title}
              </span>
            </button>
          ))}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t border-sidebar-border text-xs text-muted-foreground">
        <p>Source: OneDrive</p>
        <p>Last synced: {course.lastUpdated}</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-80 flex-col border-r border-sidebar-border bg-sidebar h-full">
        <NavContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-background/80 backdrop-blur-md border-b">
        <span className="font-serif font-bold text-sm truncate max-w-[200px]">
          {course.title}
        </span>
        <Sheet open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-80 bg-sidebar border-r-sidebar-border">
            <NavContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-hidden relative pt-[60px] md:pt-0">
        {children}
      </main>
    </div>
  );
};
