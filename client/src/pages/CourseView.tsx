import React, { useState, useEffect, useRef } from "react";
import { useRoute } from "wouter";
import { CourseLayout } from "@/components/layout/CourseLayout";
import { SlideBlock } from "@/components/slide/SlideBlock";
import { MOCK_COURSE } from "@/lib/mockData";
import { toast } from "@/hooks/use-toast";

export default function CourseView() {
  const [, params] = useRoute("/course/:id");
  const [activeUnitId, setActiveUnitId] = useState(MOCK_COURSE.units[0].id);
  const [isUpdating, setIsUpdating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const unitRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Mock course loading
  const course = MOCK_COURSE;

  const handleUnitSelect = (unitId: string) => {
    setActiveUnitId(unitId);
    const element = unitRefs.current[unitId];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleUpdate = () => {
    setIsUpdating(true);
    toast({
      title: "Syncing with OneDrive",
      description: "Checking presentation for changes...",
    });
    
    setTimeout(() => {
      setIsUpdating(false);
      toast({
        title: "Up to date",
        description: "Course content matches the source presentation.",
        variant: "default",
      });
    }, 2000);
  };

  // Setup intersection observer to update active unit on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Logic could be refined to detect which one takes up most space
            // For now, simple detection
            setActiveUnitId(entry.target.id);
          }
        });
      },
      {
        root: scrollRef.current,
        threshold: 0.2, // Trigger when 20% of the unit is visible
        rootMargin: "-10% 0px -50% 0px" // Bias towards top
      }
    );

    Object.values(unitRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [course]);

  if (!course) return <div>Course not found</div>;

  return (
    <CourseLayout
      course={course}
      activeUnitId={activeUnitId}
      onUnitSelect={handleUnitSelect}
      isUpdating={isUpdating}
      onUpdate={handleUpdate}
    >
      <div 
        ref={scrollRef}
        className="h-full overflow-y-auto scroll-smooth bg-gray-50/50"
      >
        <div className="max-w-4xl mx-auto pb-32">
          {course.units.map((unit) => (
            <div
              key={unit.id}
              id={unit.id}
              ref={(el) => { unitRefs.current[unit.id] = el; }}
              className="scroll-mt-4"
            >
              {unit.slides.map((slide, index) => (
                <SlideBlock 
                  key={slide.id} 
                  slide={slide} 
                  className={index === 0 ? "mb-0" : "mb-0 border-b border-gray-100"} 
                />
              ))}
              
              {/* Gap between units */}
              <div className="h-24 bg-transparent flex items-center justify-center opacity-20 pointer-events-none">
                <div className="w-2 h-2 rounded-full bg-slate-400 mx-1" />
                <div className="w-2 h-2 rounded-full bg-slate-400 mx-1" />
                <div className="w-2 h-2 rounded-full bg-slate-400 mx-1" />
              </div>
            </div>
          ))}
          
          <div className="p-12 text-center text-muted-foreground">
            <h3 className="font-serif text-xl mb-2">End of Course</h3>
            <p>You have completed all units in this presentation.</p>
          </div>
        </div>
      </div>
    </CourseLayout>
  );
}
