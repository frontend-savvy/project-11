import MentorCard from "@/components/mentor-card";

export type Mentor = {
  id: number;
  name: string;
  title: string;
  expertise: string;
  image: string;
  rating: number;
  students: string;
};

const mentors: Mentor[] = [
  {
    id: 1,
    name: "Sarah Chen",
    title: "Creative Director & Founder",
    expertise: "Design & Branding",
    image: "/professional-mentor-woman.jpg",
    rating: 4.95,
    students: "500+",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    title: "Senior Designer",
    expertise: "UX/UI & Animation",
    image: "/professional-mentor-man.jpg",
    rating: 4.9,
    students: "380+",
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    title: "Brand Strategist",
    expertise: "Marketing & Strategy",
    image: "/professional-mentor-woman-2.jpg",
    rating: 4.88,
    students: "420+",
  },
];

export default function Mentors() {
  return (
    <section className="py-20 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Learn form Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get mentored by award-winning professionals with decades of combined
            experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mentors.map((mentor) => (
            <MentorCard key={mentor.id} mentor={{ ...mentor }} />
          ))}
        </div>
      </div>
    </section>
  );
}
