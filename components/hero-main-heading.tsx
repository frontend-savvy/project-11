export default function HeroMainHeading() {
  return (
    <div className="space-y-4">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight animate-fade-in-up">
        Boosst Your{" "}
        <span className="block bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Creative Skills
        </span>
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
        Master the art of learning. Get expert guidance, industry-leading
        courses, and mentorship from creative professionals worldwide.
      </p>
    </div>
  );
}
