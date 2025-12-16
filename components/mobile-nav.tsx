import { Button } from "@/components/ui/button";
import Link from "next/link";

const navItems = [
  { href: "#courses", label: "Courses" },
  { href: "#mentors", label: "Mentors" },
  { href: "#features", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export default function MobileNav() {
  return (
    <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-border pt-4">
      {navItems.map(({ href, label }) => (
        <Link
          className="block text-muted-foreground hover:text-foreground transition-colors py-2"
          href={href}
          key={href}
        >
          {label}
        </Link>
      ))}
      <Button className="w-full hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer">
        Start Learning
      </Button>
    </div>
  );
}
