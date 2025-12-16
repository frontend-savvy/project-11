import { ElementType } from "react";

type FeatureCardProps = {
  icon: ElementType;
  title: string;
  description: string;
  color: string;
};

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
}: FeatureCardProps) {
  return (
    <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
      <div
        className={`w-12 h-12 rounded-lg bg-linear-to-br ${color} to-transparent p-3 mb-4 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-primary/50  transition-all duration-300`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
