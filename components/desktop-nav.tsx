import Link from "next/link";

const navItems = [
  { href: "#courses", label: "Courses" },
  { href: "#mentors", label: "Mentors" },
  { href: "#features", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export default function DesktopNav() {
  return (
    <nav className="hidden md:flex items-center gap-8">
      {navItems.map(({ href, label }) => (
        <Link
          href={href}
          key={href}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
