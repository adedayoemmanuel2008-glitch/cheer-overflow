import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const fallbackTestimonies = [
  { name: "DANIEL", message: "ENTHUSIASM transformed my tech journey entirely." },
  { name: "SARAH", message: "A comprehensive roadmap and outstanding mentorship!" },
  { name: "MICHAEL", message: "I constructed my first website within weeks." },
  { name: "DARASIMI", message: "ENTHUSIASM taught me advanced video and photo editing skills." },
];

const TestimonialsSection = () => {
  const { data: dbTestimonies } = useQuery({
    queryKey: ["approved-testimonies"],
    queryFn: async () => {
      const { data } = await supabase
        .from("testimonies")
        .select("name, message")
        .eq("approved", true)
        .order("created_at", { ascending: false })
        .limit(8);
      return data;
    },
  });

  const testimonies = dbTestimonies && dbTestimonies.length > 0 ? dbTestimonies : fallbackTestimonies;

  return (
    <section className="section-padding bg-muted/50">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12"
        >
          Testimonials from Our Learners
        </motion.h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonies.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 border border-border relative"
            >
              <Quote className="text-accent/30 absolute top-4 right-4" size={28} />
              <p className="text-muted-foreground mb-4 italic">"{t.message}"</p>
              <p className="font-heading font-bold text-foreground">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
