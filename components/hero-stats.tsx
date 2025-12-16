const heroStats = [
  { value: "10K+", label: "Active Learners" },
  { value: "500+", label: "Expert Courses" },
  { value: "98%", label: "Success Rate" },
];
export default function HeroStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
      {heroStats.map((stat, idx) => (
        <div
          className="p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1"
          key={idx}
        >
          <div className="text-3xl font-bold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
            {stat.value}
          </div>
          <div className="text-sm text-muted-foreground ">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
