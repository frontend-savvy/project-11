import FeatureCard from "@/components/feature-card";
import { Award, BookOpen, Users, Zap } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Comprehensive Courses",
    description:
      "Learn from industry leaders with structured, hands-on curriculum designed for real-world impact.",
    color: "from-primary",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Get personalized guidance from creative professionals with years of real-world experience.",
    color: "from-accent",
  },
  {
    icon: Zap,
    title: "Fast Learning",
    description:
      "Master skills in weeks, not months. Our accelerated learning paths are proven effective.",
    color: "from-secondary",
  },
  {
    icon: Award,
    title: "Recognized Credentials",
    description:
      "Earn certificates valued by top companies and showcase your achievements to employers.",
    color: "from-chart-4",
  },
];

export default function Features() {
  return (
    <section className="py-20 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Why Choose SkillForge
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to transform your career and unlock your
            creative potential.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard
              key={idx}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
