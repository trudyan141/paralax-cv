import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeIn } from "@/components/fade-in";

const Faq = () => {
  const faqItems = [
    {
      question: "What is your primary tech stack for frontend development?",
      answer:
        "I specialize in the modern JavaScript ecosystem. My primary stack includes React.js, Next.js for server-side rendering and static site generation, TypeScript for type safety, and Tailwind CSS for utility-first styling. This combination allows me to build highly performant, scalable, and maintainable web applications.",
    },
    {
      question: "Can you elaborate on your experience with smart contracts and Web3?",
      answer:
        "My Web3 experience is centered around the Ethereum ecosystem. I write smart contracts using Solidity and use frameworks like Hardhat for development and testing. On the frontend, I integrate with smart contracts using libraries like Ethers.js or Viem, creating decentralized applications (dApps) with seamless user experiences.",
    },
    {
      question: "Are you available for freelance projects or full-time opportunities?",
      answer:
        "I am open to discussing both challenging freelance projects and compelling full-time roles that align with my expertise in frontend and Web3 development. Feel free to reach out via the contact button below to discuss your project or opportunity in more detail.",
    },
  ];

  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto max-w-3xl px-4">
        <FadeIn>
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Quick answers to some common inquiries.
            </p>
          </div>
        </FadeIn>
        <FadeIn>
          <Accordion type="single" collapsible className="mt-12 w-full">
            {faqItems.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-left text-lg hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </div>
    </section>
  );
};

export default Faq;
