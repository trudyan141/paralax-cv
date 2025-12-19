import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FadeIn } from "@/components/fade-in";

const About = () => {
  const stats = [
    { value: "4+", label: "Years Experience" },
    { value: "50+", label: "Projects Completed" },
    { value: "5+", label: "Frameworks Mastered" },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <FadeIn>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center">
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
                Passionate developer crafting digital experiences
              </h2>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                I thrive at the intersection of design and technology, building high-quality, scalable web applications and decentralized solutions that are not only functional but also beautiful and intuitive.
              </p>
            </div>
            <div>
              <Card className="bg-card/50">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                    {stats.map((stat, index) => (
                      <div key={stat.label} className="relative text-center">
                        {index > 0 && (
                          <Separator orientation="vertical" className="absolute left-0 top-1/2 hidden h-1/2 -translate-y-1/2 sm:block" />
                        )}
                        <p className="font-headline text-5xl font-bold text-primary">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-sm font-medium text-muted-foreground">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;
