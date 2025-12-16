"use client";

import { Menu, X } from "lucide-react";

import DesktopNav from "@/components/desktop-nav";
import Logo from "@/components/logo";
import MobileNav from "@/components/mobile-nav";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Logo />
          <DesktopNav />
          {/* CTA BUTTON */}
          <div className="hidden md:block">
            <Button className="hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer">
              Start Learning
            </Button>
          </div>
          {/* mobile menu button */}
          <Button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground hover:text-primary transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
        {/* mobile nav */}
        {isOpen && <MobileNav />}
      </div>
    </header>
  );
}
