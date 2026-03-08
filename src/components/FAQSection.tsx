import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { q: "Is it truly free?", a: "Yes, ENTHUSIASM 1.0 offers a completely free learning experience." },
  { q: "Is prior experience required?", a: "No prior experience is necessary. We guide you from the novice level." },
  { q: "What does mentorship entail?", a: "Seasoned mentors offer guidance, project feedback, and career advice." },
  { q: "Can I work on real projects?", a: "Indeed, all paths incorporate hands-on, real-world projects." },
  { q: "Will the Pro Plan be compulsory?", a: "No. The complimentary plan remains available to everyone." },
  { q: "Does the Pro Plan include mentorship?", a: "Yes. The Pro Plan offers hands-on, real-world projects with full mentorship support." },
];

const FAQSection = () => (
  <section id="faq" className="section-padding bg-muted/50">
    <div className="container max-w-3xl">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12"
      >
        Common Inquiries
      </motion.h2>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl border border-border px-6">
            <AccordionTrigger className="font-heading font-semibold text-foreground hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
