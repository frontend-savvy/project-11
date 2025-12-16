import { Sparkles } from "lucide-react";

export default function Badge() {
  return (
    <div className="flex justify-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-sm text-muted-foreground">
          Transform Your Future With SkillForge
        </span>
      </div>
    </div>
  );
}
