"use client";

import * as React from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const Header = () => {
  const [activeSection, setActiveSection] = React.useState("hero");

  const navLinks = [
    { id: "about", name: "About" },
    { id: "technologies", name: "Technologies" },
    { id: "projects", name: "Projects" },
    { id: "contact", name: "Contact" },
  ];

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", ...navLinks.map(l => l.id)];
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(sectionId);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navLinks]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    // Update URL hash without jumping
    if (history.pushState) {
        history.pushState(null, "", href);
    } else {
        window.location.hash = href;
    }
  };


  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4">
      <div className="mx-auto flex items-center justify-between gap-8 rounded-full border border-white/10 bg-black/70 px-6 py-2.5 backdrop-blur-lg">
        <Link href="#hero" onClick={(e) => handleLinkClick(e, '#hero')}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, `#${link.id}`)}
              className={cn(
                "relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                activeSection === link.id && "text-foreground"
              )}
            >
              {link.name}
              {activeSection === link.id && (
                <span className="absolute -bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-primary"></span>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
