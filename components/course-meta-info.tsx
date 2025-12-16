import { Course } from "@/components/courses";
import { Clock, Users } from "lucide-react";

export default function CourseMetaInfo({ course }: { course: Course }) {
  return (
    <div className="space-y-2 pt-4 border-t border-border/50">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Users className="w-4 h-4" />
        {course.students} students
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="w-4 h-4" />
        {course.duration}
      </div>
    </div>
  );
}
