import Badge from "@/components/badge";
import HeroBlobs from "@/components/hero-blobs";
import HeroCtaButtons from "@/components/hero-cta-buttons";
import HeroMainHeading from "@/components/hero-main-heading";
import HeroStats from "@/components/hero-stats";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20 md:pt-0 bg-linear-to-b from-background via-background to-card/50">
      <HeroBlobs />
      <div className="relative max-w-4xl mx-auto text-center space-y-8">
        <Badge />
        <HeroMainHeading />
        <HeroCtaButtons />
        <HeroStats />
      </div>
    </section>
  );
}
