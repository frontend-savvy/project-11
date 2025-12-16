import Image from "next/image";

export default function VisualImage() {
  return (
    <div className="relative h-96 rounded-2xl overflow-hidden border border-border/50 bg-card/50 backdrop-blur">
      <Image
        fill
        src="/creative-learning-workspace.jpg"
        alt="Learning workspace"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
    </div>
  );
}
