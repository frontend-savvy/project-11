import { Benefit } from "@/components/cta";
import { CheckCircle } from "lucide-react";

export default function BenefitsList({ benefits }: { benefits: Benefit[] }) {
  return (
    <div className="space-y-3">
      {benefits.map((benefit) => (
        <div className="flex items-start gap-3" key={benefit.id}>
          <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <span className="text-foreground">{benefit.text}</span>
        </div>
      ))}
    </div>
  );
}
