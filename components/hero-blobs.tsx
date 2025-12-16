export default function HeroBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl 
      animate-pulse animation-delay-2000"
      />
    </div>
  );
}
