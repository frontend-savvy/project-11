import { Course } from "@/components/courses";
import { Star } from "lucide-react";

export default function CourseContent({ course }: { course: Course }) {
  return (
    <>
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full font-semibold">
          {course.level}
        </span>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
          <span className="text-xs font-semibold text-foreground">
            {course.rating}
          </span>
        </div>
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1 leading-snug">
        {course.title}
      </h3>
    </>
  );
}
