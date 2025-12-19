import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";

const Cta = () => {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-card/50">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <FadeIn>
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Ready to build the future of the web?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            I'm always excited to discuss new projects, innovative ideas, or opportunities for collaboration.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <a href="mailto:contact@lkt.dev">Contact for Collaboration</a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Cta;
