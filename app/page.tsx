import Courses from "@/components/courses";
import CTA from "@/components/cta";

import Features from "@/components/features";
import Hero from "@/components/hero";
import Mentors from "@/components/mentors";
import Newsletter from "@/components/newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Courses />
      <Mentors />
      <CTA />
      <Newsletter />
    </main>
  );
}
