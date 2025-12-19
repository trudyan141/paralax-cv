import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/fade-in";

const Technologies = () => {
  const techList = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Solidity",
    "Tailwind CSS",
    "Node.js",
    "GraphQL",
    "PostgreSQL",
  ];

  return (
    <section id="technologies" className="py-24 sm:py-32 bg-card/50">
      <div className="container mx-auto max-w-7xl px-4">
        <FadeIn>
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
              Technologies I Work With
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              From frontend frameworks to blockchain development, I use a modern and robust stack to build high-quality digital products.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-8">
            {techList.map((tech, index) => (
              <FadeIn key={tech} delay={index * 0.1}>
                <Card
                  className="flex items-center justify-center p-6 transition-all duration-300 hover:bg-accent/20 hover:border-primary/50"
                >
                  <p className="text-center font-medium text-foreground">{tech}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;
