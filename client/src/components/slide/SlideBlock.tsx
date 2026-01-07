import React from "react";
import { cn } from "@/lib/utils";
import { Slide } from "@/lib/mockData";
import { motion } from "framer-motion";

interface SlideBlockProps {
  slide: Slide;
  className?: string;
}

export const SlideBlock: React.FC<SlideBlockProps> = ({ slide, className }) => {
  if (slide.type === "cover") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className={cn(
          "w-full aspect-video flex flex-col items-center justify-center p-12 text-center",
          "bg-secondary text-secondary-foreground shadow-sm",
          className
        )}
        id={`slide-${slide.id}`}
        data-testid={`slide-cover-${slide.id}`}
      >
        <div className="max-w-3xl space-y-4">
          <span className="text-sm font-medium tracking-widest uppercase opacity-80">
            Unit Start
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
            {slide.title}
          </h2>
          <div className="w-16 h-1 bg-secondary-foreground/20 mx-auto mt-6" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -200px 0px" }}
      transition={{ duration: 0.5 }}
      className={cn("w-full bg-white relative group", className)}
      id={`slide-${slide.id}`}
      data-testid={`slide-content-${slide.id}`}
    >
      <img
        src={slide.imageUrl}
        alt="Presentation Slide"
        className="w-full h-auto shadow-sm"
        loading="lazy"
      />
      {/* Optional: Hover overlay to show it's a slide */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors pointer-events-none" />
    </motion.div>
  );
};
