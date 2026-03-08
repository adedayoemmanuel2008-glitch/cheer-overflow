import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block bg-accent/10 text-accent font-semibold text-sm px-4 py-1.5 rounded-full mb-6 border border-accent/20">
            🚀 100% Free Tech Education
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Acquire Tech Skills{" "}
            <span className="text-gradient">for Free</span> with Expert
            Guidance
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg">
            ENTHUSIASM is a human-powered educational platform that assists
            students and novices in entering the tech industry through
            structured learning pathways and practical projects.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="lg" asChild>
              <a
                href="https://enthusiasm-1-0.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Learning Free <ArrowRight className="ml-1" />
              </a>
            </Button>
            <Button variant="accent-outline" size="lg" onClick={scrollToFeatures}>
              <BookOpen className="mr-1" /> Discover Courses
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-accent/10">
            <img
              src={heroImage}
              alt="Students learning technology together"
              className="w-full h-auto object-cover"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-card rounded-xl p-4 shadow-lg border border-border hidden md:block">
            <p className="font-heading font-bold text-2xl text-foreground">500+</p>
            <p className="text-sm text-muted-foreground">Active Learners</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
