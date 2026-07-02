"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/expertise", label: "Expertise" },
  { href: "/projects", label: "Projects" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${scrolled
        ? "bg-[#09090b]/80 backdrop-blur-xl border-b border-[#27272a]/50 py-4 shadow-sm"
        : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="group" data-magnetic>
          <span className="font-heading font-bold text-xl tracking-tighter text-[#ffffff] uppercase mix-blend-difference">
            Sudhanshu sonkar<span className="text-[#a1a1aa]">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#a1a1aa] hover:text-[#ffffff] transition-colors uppercase tracking-widest relative group"
              data-magnetic
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#ffffff] transition-all group-hover:w-full" />
            </Link>
          ))}
          <a 
            href="mailto:sudhanshusonkarsunsor@gmail.com" 
            className="text-xs font-bold text-[#09090b] bg-[#ffffff] px-6 py-2.5 rounded-full uppercase tracking-widest hover:bg-[#a1a1aa] transition-colors ml-4"
            data-magnetic
          >
            Let's Talk
          </a>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="text-white hover:text-[#a1a1aa]" />}>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#09090b] border-[#27272a]">
              <nav className="flex flex-col gap-8 mt-16 px-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-2xl font-bold text-[#a1a1aa] hover:text-[#ffffff] transition-colors uppercase tracking-widest"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
