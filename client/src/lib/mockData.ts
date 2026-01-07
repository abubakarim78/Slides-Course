import titleSlide from "@assets/generated_images/corporate_presentation_title_slide.png";
import bulletSlide from "@assets/generated_images/presentation_slide_with_bullet_points.png";
import diagramSlide from "@assets/generated_images/presentation_slide_with_diagram.png";

export type SlideType = "cover" | "content";

export interface Slide {
  id: string;
  type: SlideType;
  title?: string; // For cover slides
  imageUrl?: string; // For content slides
  htmlContent?: string; // Optional: if we were doing HTML conversion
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

export const MOCK_COURSE: Course = {
  id: "course-abc-123",
  title: "Effective Business Communication",
  sourceUrl: "https://onedrive.live.com/view.aspx?resid=123456",
  lastUpdated: "Just now",
  units: [
    {
      id: "unit-1",
      title: "Course Overview",
      slides: [
        {
          id: "s-1-1",
          type: "cover",
          title: "Course Overview",
        },
        {
          id: "s-1-2",
          type: "content",
          imageUrl: titleSlide,
        },
        {
          id: "s-1-3",
          type: "content",
          imageUrl: bulletSlide,
        },
      ],
    },
    {
      id: "unit-2",
      title: "Verbal Strategies",
      slides: [
        {
          id: "s-2-1",
          type: "cover",
          title: "Verbal Strategies",
        },
        {
          id: "s-2-2",
          type: "content",
          imageUrl: diagramSlide,
        },
        {
          id: "s-2-3",
          type: "content",
          imageUrl: bulletSlide,
        },
         {
          id: "s-2-4",
          type: "content",
          imageUrl: titleSlide, // Reusing for length
        },
      ],
    },
    {
      id: "unit-3",
      title: "Non-Verbal Communication",
      slides: [
         {
          id: "s-3-1",
          type: "cover",
          title: "Non-Verbal Communication",
        },
        {
          id: "s-3-2",
          type: "content",
          imageUrl: diagramSlide,
        },
        {
          id: "s-3-3",
          type: "content",
          imageUrl: bulletSlide,
        },
      ]
    }
  ],
};
