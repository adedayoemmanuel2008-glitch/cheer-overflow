import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ctaBg from "@/assets/cta-bg.jpg";

const CTASection = () => (
  <section className="section-padding">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-3xl p-12 md:p-16 text-center overflow-hidden"
      >
        <img
          src={ctaBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-hero-gradient opacity-80" />
        <div className="relative z-10">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Embark on Your Tech Journey Today
          </h2>
          <p className="text-primary-foreground/70 text-lg mb-8 max-w-lg mx-auto">
            Join countless learners developing genuine digital skills.
          </p>
          <Button
            size="lg"
            variant="hero"
            asChild
          >
            <a href="https://enthusiasm-1-0.onrender.com" target="_blank" rel="noopener noreferrer">
              Begin Learning for Free <ArrowRight className="ml-1" />
            </a>
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
