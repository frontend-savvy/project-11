import CourseContent from "@/components/course-content";
import CourseImage from "@/components/course-image";
import CourseMetaInfo from "@/components/course-meta-info";
import { Course } from "@/components/courses";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/30">
      <CourseImage image={course.image} title={course.title} />
      <div className="p-4">
        <CourseContent course={{ ...course }} />
        <CourseMetaInfo course={{ ...course }} />

        <button className="w-full mt-4 px-4 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hove:shadow-primary/40 active:scale-95">
          Explore
        </button>
      </div>
    </div>
  );
}
