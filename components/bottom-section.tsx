import { Mail, Phone } from "lucide-react";
import Link from "next/link";

export default function BottomSection() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} SkillForge. All rights reserved.
      </p>
      <div className="flex items-center gap-4">
        <Link
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
          href="mailto:hello@skillforge.com"
        >
          <Mail className="w-4 h-4" />
          Contact
        </Link>
        <Link
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
          href="tel:+1234567890"
        >
          <Phone className="w-4 h-4" />
          Support
        </Link>
      </div>
    </div>
  );
}
