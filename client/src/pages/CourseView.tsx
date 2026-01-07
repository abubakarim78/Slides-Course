import React, { useState, useEffect, useRef } from "react";
import { useRoute } from "wouter";
import { CourseLayout } from "@/components/layout/CourseLayout";
import { SlideBlock } from "@/components/slide/SlideBlock";
import { Course, getStoredCourses, saveCourse } from "@/lib/mockData";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function CourseView() {
  const [, params] = useRoute("/course/:id");
  const [course, setCourse] = useState<Course | null>(null);
  const [activeUnitId, setActiveUnitId] = useState<string | undefined>();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const unitRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      const courses = getStoredCourses();
      const found = courses.find(c => c.id === params?.id);
      if (found) {
        setCourse(found);
        setActiveUnitId(found.units[0].id);
      }
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [params?.id]);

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
      title: "Syncing with Source",
      description: "Checking for presentation updates...",
    });
    
    setTimeout(() => {
      if (course) {
        const updatedCourse = {
          ...course,
          lastUpdated: new Date().toLocaleString()
        };
        setCourse(updatedCourse);
        saveCourse(updatedCourse);
      }
      setIsUpdating(false);
      toast({
        title: "Successfully Synced",
        description: "Course content is now up to date.",
      });
    }, 2000);
  };

  useEffect(() => {
    if (!course) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveUnitId(entry.target.id);
          }
        });
      },
      {
        root: scrollRef.current,
        threshold: 0.1,
        rootMargin: "-10% 0px -70% 0px"
      }
    );

    Object.values(unitRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [course]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground animate-pulse font-medium">Loading course material...</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-background p-4 text-center">
        <h2 className="text-2xl font-serif font-bold mb-2">Course Not Found</h2>
        <p className="text-muted-foreground mb-6">The course you're looking for doesn't exist or has been removed.</p>
        <button onClick={() => window.location.href = "/"} className="text-primary font-medium hover:underline">
          Return to Dashboard
        </button>
      </div>
    );
  }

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