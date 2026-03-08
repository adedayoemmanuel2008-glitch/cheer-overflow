import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";

const fallbackTestimonies = [
  { name: "DANIEL", message: "ENTHUSIASM transformed my tech journey entirely." },
  { name: "SARAH", message: "A comprehensive roadmap and outstanding mentorship!" },
  { name: "MICHAEL", message: "I constructed my first website within weeks." },
  { name: "DARASIMI", message: "ENTHUSIASM taught me advanced video and photo editing skills." },
];

const TestimonialsSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
              className="bg-card rounded-xl border border-border cursor-pointer select-none overflow-hidden"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-heading font-bold text-accent">
                    {t.name.charAt(0)}
                  </div>
                  <p className="font-heading font-bold text-foreground">{t.name}</p>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-muted-foreground transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}
                />
              </div>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 relative">
                      <Quote className="text-accent/30 absolute top-0 right-6" size={24} />
                      <p className="text-muted-foreground italic">"{t.message}"</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
