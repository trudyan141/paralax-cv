import Link from "next/link";
import { Logo } from "@/components/logo";
import { Github, Linkedin, X } from "lucide-react";

const Footer = () => {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Tech", href: "#technologies" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, href: "https://github.com", name: "GitHub" },
    { icon: <Linkedin className="h-5 w-5" />, href: "https://linkedin.com", name: "LinkedIn" },
    { icon: <X className="h-5 w-5" />, href: "https://x.com", name: "X" },
  ];

  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="mb-2">
              <Logo />
            </Link>
            <p className="text-sm text-muted-foreground">
              Senior Frontend Engineer & Web3 Developer
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} LKT. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
