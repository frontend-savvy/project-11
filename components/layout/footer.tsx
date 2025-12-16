import BottomSection from "@/components/bottom-section";
import BrandSection from "@/components/brand-section";
import LinksSection from "@/components/links-section";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <BrandSection />
          <LinksSection />
        </div>
        <div className="border-t border-border my-8"></div>
        <BottomSection />
      </div>
    </footer>
  );
}
