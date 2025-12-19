import ParallaxSequence from "@/components/parallax-sequence";
import { Github, Linkedin, X } from "lucide-react";
import Link from "next/link";

interface HeroProps {
  onProgress: (progress: number) => void;
  onLoaded: () => void;
}

const Hero: React.FC<HeroProps> = ({ onProgress, onLoaded }) => {
  const socialLinks = [
    { icon: <Github />, href: "https://github.com", name: "GitHub" },
    { icon: <Linkedin />, href: "https://linkedin.com", name: "LinkedIn" },
    { icon: <X />, href: "https://x.com", name: "X" },
  ];

  return (
    <section id="hero" className="relative h-[200vh] w-full">
      <div className="sticky top-0 h-screen w-full">
        <ParallaxSequence onProgress={onProgress} onLoaded={onLoaded} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-16">
          <div className="flex-grow container mx-auto max-w-7xl px-4 flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">
              {/* Left Side Block */}
              <div className="text-left">
                <p className="text-primary font-medium">Hello, I'm a Developer</p>
                <h1 className="font-headline text-6xl sm:text-8xl lg:text-9xl font-extrabold tracking-tighter">
                  LKT
                  <br />
                  DEVELOPER
                </h1>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                  <span>#01 Frontend Engineering</span>
                  <span>#02 Web3 Development</span>
                  <span>#03 UI/UX Animation</span>
                  <span>#04 Scalable Web Apps</span>
                </div>
              </div>

              {/* Right Side Block */}
              <div className="text-left md:text-right self-end md:self-center">
                <h2 className="text-xl font-bold text-foreground">
                  Senior Frontend Engineer & Web3 Developer
                </h2>
                <p className="mt-2 max-w-md ml-auto text-muted-foreground">
                  A passionate developer crafting digital experiences with a strong focus on building high-quality, scalable web applications and decentralized solutions. I specialize in creating beautiful, functional, and user-centric designs that drive engagement and deliver exceptional results.
                </p>
              </div>
            </div>
          </div>
          
          {/* Bottom Social Icons */}
          <div className="flex justify-center gap-6">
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
      </div>
    </section>
  );
};

export default Hero;
