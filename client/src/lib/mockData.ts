import titleSlide from "@assets/generated_images/corporate_presentation_title_slide.png";
import bulletSlide from "@assets/generated_images/presentation_slide_with_bullet_points.png";
import diagramSlide from "@assets/generated_images/presentation_slide_with_diagram.png";

export type SlideType = "cover" | "content";

export interface Slide {
  id: string;
  type: SlideType;
  title?: string;
  imageUrl?: string;
}

export interface Unit {
  id: string;
  title: string;
  slides: Slide[];
}

export interface Course {
  id: string;
  title: string;
  sourceUrl: string;
  lastUpdated: string;
  units: Unit[];
}

// Simulated persistence using localStorage for the prototype
const STORAGE_KEY = "slidestream_courses";

export const getStoredCourses = (): Course[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveCourse = (course: Course) => {
  const courses = getStoredCourses();
  const index = courses.findIndex(c => c.id === course.id);
  if (index >= 0) {
    courses[index] = course;
  } else {
    courses.push(course);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
};

export const MOCK_COURSE: Course = {
  id: "course-abc-123",
  title: "Effective Business Communication",
  sourceUrl: "https://onedrive.live.com/view.aspx?resid=123456",
  lastUpdated: new Date().toLocaleString(),
  units: [
    {
      id: "unit-1",
      title: "Course Overview",
      slides: [
        { id: "s-1-1", type: "cover", title: "Course Overview" },
        { id: "s-1-2", type: "content", imageUrl: titleSlide },
        { id: "s-1-3", type: "content", imageUrl: bulletSlide },
      ],
    },
    {
      id: "unit-2",
      title: "Verbal Strategies",
      slides: [
        { id: "s-2-1", type: "cover", title: "Verbal Strategies" },
        { id: "s-2-2", type: "content", imageUrl: diagramSlide },
        { id: "s-2-3", type: "content", imageUrl: bulletSlide },
      ],
    },
  ],
};
