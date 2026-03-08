import { motion } from "framer-motion";
import { Compass, Layers, Users } from "lucide-react";

const problems = [
  {
    icon: Compass,
    title: "Absence of a Clear Pathway",
    description: "Numerous beginners are uncertain about where to begin or what to pursue next.",
  },
  {
    icon: Layers,
    title: "Overabundance of Information",
    description: "Disorganized tutorials render learning perplexing and inconsistent.",
  },
  {
    icon: Users,
    title: "Deficiency of Mentorship",
    description: "Lack of structured guidance or feedback hinders progress.",
  },
];

const ProblemSection = () => (
  <section className="section-padding bg-muted/50">
    <div className="container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12"
      >
        Why Learning Technology Can Be Daunting
      </motion.h2>
      <div className="grid md:grid-cols-3 gap-8">
        {problems.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card rounded-xl p-8 shadow-sm border border-border hover:-translate-y-1 transition-transform"
          >
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5">
              <p.icon className="text-accent" size={24} />
            </div>
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">{p.title}</h3>
            <p className="text-muted-foreground">{p.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
