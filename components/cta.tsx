import BenefitsList from "@/components/benefits-list";
import VisualImage from "@/components/visual-image";
import { ArrowRight } from "lucide-react";
export type Benefit = {
  id: number;
  text: string;
};

const benefits: Benefit[] = [
  { id: 1, text: "Lifetime access to all course materials" },
  { id: 2, text: "1-on-1 mentorship sessions included" },
  { id: 3, text: "Industry-recognized certificates" },
  { id: 4, text: "Community of 10K+ creative professionals" },
];

export default function CTA() {
  return (
    <section className="py-20 px-4 md:px-6 lg:px-8 bg-linear-to-r from-primary/20 via-accent/20 to-primary/20 border-y border-border">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Start Your Creative Journey
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of professionals who&apos;ve transformed their
              careers with SkillForge.
            </p>
            <BenefitsList benefits={benefits} />
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold flex items-center gap-2 hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105">
              Get Started Today
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          {/* RIGHT */}
          <VisualImage />
        </div>
      </div>
    </section>
  );
}
