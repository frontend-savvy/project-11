import { ArrowRight } from "lucide-react";

export default function HeroCtaButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6 animate-fade-in-up animation-delay-400">
      <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold flex items-center gap-2 hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 active:scale-95 hover:-translate-y-1">
        Start Free Trial
        <ArrowRight className="w-5 h-5" />
      </button>
      <button className="px-8 py-4 bg-card border border-border hover:border-primary/50 text-foreground rounded-full font-semibold transition-all duration-300 hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
        Watch Demo
      </button>
    </div>
  );
}
