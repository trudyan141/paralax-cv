import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/fade-in";

const Projects = () => {
  const projects = [
    {
      title: "DeFi Liquidity DApp",
      description: "A decentralized application for providing liquidity and swapping tokens on the Ethereum network.",
      image: PlaceHolderImages.find(p => p.id === 'project-defi') || { imageUrl: 'https://picsum.photos/seed/1/600/400', imageHint: 'abstract crypto' },
      link: "#"
    },
    {
      title: "Gaming Hub Web3",
      description: "A Web3 platform for gamers to connect, compete, and trade in-game assets as NFTs.",
      image: PlaceHolderImages.find(p => p.id === 'project-gaming') || { imageUrl: 'https://picsum.photos/seed/2/600/400', imageHint: 'futuristic gaming' },
      link: "#"
    },
    {
      title: "Premium E-commerce Store",
      description: "A high-performance, visually stunning e-commerce experience for a luxury brand.",
      image: PlaceHolderImages.find(p => p.id === 'project-ecommerce') || { imageUrl: 'https://picsum.photos/seed/3/600/400', imageHint: 'luxury fashion' },
      link: "#"
    },
  ];

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <FadeIn>
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              A selection of projects that showcase my skills in frontend, Web3, and UI/UX.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.title} delay={index * 0.1}>
              <Link href={project.link} className="group block">
                <Card className="h-full overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                  <CardHeader className="p-0">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={project.image.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={project.image.imageHint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="flex items-center justify-between text-xl font-bold">
                      {project.title}
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                    </CardTitle>
                    <p className="mt-2 text-muted-foreground">{project.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
