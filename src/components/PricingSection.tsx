import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Clock, X } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const PricingSection = () => {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    const { error } = await supabase.from("waitlist").insert({
      name: name.trim(),
      email: email.trim(),
      phone_number: phone.trim() || null,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Could not join waitlist. Try again.");
    } else {
      toast.success("You've joined the waitlist! We'll notify you when Pro launches.");
      setName("");
      setEmail("");
      setPhone("");
      setShowModal(false);
    }
  };

  return (
    <>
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
              <Button variant="accent-outline" className="w-full" onClick={() => setShowModal(true)}>
                Join the Waitlist
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Waitlist Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShowModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-2xl p-6 w-full max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
              <X size={20} />
            </button>
            <h3 className="font-heading text-xl font-bold text-foreground mb-2">Join the Pro Waitlist</h3>
            <p className="text-sm text-muted-foreground mb-5">
              We'll notify you via email or phone when the Pro plan launches.
            </p>
            <form onSubmit={handleWaitlist} className="space-y-3">
              <input
                type="text"
                placeholder="Your name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <input
                type="email"
                placeholder="Your email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <input
                type="tel"
                placeholder="Phone number (optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button type="submit" variant="hero" className="w-full" disabled={submitting}>
                {submitting ? "Joining..." : "Join Waitlist"}
              </Button>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default PricingSection;
