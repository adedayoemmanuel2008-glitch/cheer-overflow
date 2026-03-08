import { motion } from "framer-motion";
import { Brain, Map, TrendingUp, FolderKanban, HeartHandshake, BarChart3 } from "lucide-react";

const features = [
  { icon: Brain, title: "Personalized Learning Assistant", desc: "Tailored guidance from seasoned mentors." },
  { icon: Map, title: "Organized Learning Paths", desc: "A clear, step-by-step educational roadmap." },
  { icon: TrendingUp, title: "From Novice to Expert", desc: "Progress from a beginner to a professional level." },
  { icon: FolderKanban, title: "Project-Centric Learning", desc: "Engage in real-world projects to enhance skills." },
  { icon: HeartHandshake, title: "Supportive Community", desc: "Collaborate and learn with peers." },
  { icon: BarChart3, title: "Track Your Progress", desc: "Monitor your advancement and stay inspired." },
];

const FeaturesSection = () => (
  <section id="features" className="section-padding">
    <div className="container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12"
      >
        Remarkable Features
      </motion.h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl p-7 border border-border hover:shadow-glow hover:-translate-y-1 transition-all group"
          >
            <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <f.icon className="text-accent" size={22} />
            </div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-2">{f.title}</h3>
            <p className="text-muted-foreground text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
