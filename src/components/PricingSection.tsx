import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Clock } from "lucide-react";
import { toast } from "sonner";

const PricingSection = () => {
  const handleWaitlist = () => {
    toast.success("You've been added to the waitlist! We'll notify you when Pro launches.");
  };

  return (
    <section id="pricing" className="section-padding">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12"
        >
          Transparent Pricing
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 border-2 border-accent shadow-glow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-4 py-1 text-xs font-bold rounded-bl-lg">
              POPULAR
            </div>
            <h3 className="font-heading text-xl font-bold text-foreground mb-2">Free Plan</h3>
            <p className="text-4xl font-heading font-bold text-foreground mb-4">
              $0 <span className="text-base text-muted-foreground font-normal">/forever</span>
            </p>
            <ul className="space-y-3 mb-8">
              {["All beginner courses", "Expert mentorship", "Real-world projects", "Community access"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-muted-foreground">
                  <Check className="text-accent flex-shrink-0" size={18} /> {item}
                </li>
              ))}
            </ul>
            <Button variant="hero" className="w-full" asChild>
              <a href="https://enthusiasm-1-0.onrender.com" target="_blank" rel="noopener noreferrer">
                Start Learning <ArrowRight className="ml-1" size={18} />
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 border border-border"
          >
            <h3 className="font-heading text-xl font-bold text-foreground mb-2">Pro Plan</h3>
            <p className="text-4xl font-heading font-bold text-foreground mb-4">
              Coming Soon
            </p>
            <ul className="space-y-3 mb-8">
              {["Advanced mentorship", "Certifications", "Exclusive content", "Priority support"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="text-muted-foreground/50 flex-shrink-0" size={18} /> {item}
                </li>
              ))}
            </ul>
            <Button variant="accent-outline" className="w-full" onClick={handleWaitlist}>
              Join the Waitlist
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
