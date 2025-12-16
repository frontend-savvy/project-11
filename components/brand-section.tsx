import { Zap } from "lucide-react";

export default function BrandSection() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Zap className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-lg font-bold text-foreground">SkillForge</span>
      </div>
      <p className="text-muted-foreground text-sm">
        Empowering creators and professionals worldwide.
      </p>
    </div>
  );
}
