import CourseCard from "@/components/course-card";

export type Course = {
  id: number;
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  students: string;
  duration: string;
  rating: number;
  image: string;
};

const courses: Course[] = [
  {
    id: 1,
    title: "Creative Web Design",
    description: "Master modern web design principles with hands-on projects.",
    level: "Intermediate",
    students: "2.5K",
    duration: "8 weeks",
    rating: 4.9,
    image: "/web-design-course.png",
  },
  {
    id: 2,
    title: "Advanced Animation",
    description: "Create stunning animations that engage and delight users.",
    level: "Advanced",
    students: "1.8K",
    duration: "10 weeks",
    rating: 4.8,
    image: "/animation-course.jpg",
  },
  {
    id: 3,
    title: "UI/UX Mastery",
    description: "Design user-centric interfaces that solve real problems.",
    level: "Beginner",
    students: "3.2K",
    duration: "6 weeks",
    rating: 4.95,
    image: "/ui-ux-design-concept.png",
  },
  {
    id: 4,
    title: "Creative Leadership",
    description: "Lead creative teams and manage high-impact projects.",
    level: "Advanced",
    students: "1.2K",
    duration: "12 weeks",
    rating: 4.85,
    image: "/diverse-group-leadership.png",
  },
];

export default function Courses() {
  return (
    <section
      id="courses"
      className="py-20 px-4 md:px-6 lg:px-8 bg-linear-to-b from-background to-card/30"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-6">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Featured Courses
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {" "}
            Curated learning paths designed to accelerate your creative journey.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={{ ...course }} />
          ))}
        </div>
      </div>
    </section>
  );
}
