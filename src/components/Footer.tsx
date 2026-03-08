import { Link } from "react-router-dom";
import { Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/enthusiasm-logo.png";

const Footer = () => {
  const { toast } = useToast();
  const [feedbackName, setFeedbackName] = useState("");
  const [feedbackEmail, setFeedbackEmail] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [sending, setSending] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackName.trim() || !feedbackMessage.trim()) return;
    setSending(true);
    const { error } = await supabase.from("feedback").insert({
      name: feedbackName.trim(),
      email: feedbackEmail.trim() || null,
      message: feedbackMessage.trim(),
    });
    setSending(false);
    if (error) {
      toast({ title: "Error", description: "Could not send feedback. Try again.", variant: "destructive" });
    } else {
      toast({ title: "Thank you!", description: "Your feedback has been sent." });
      setFeedbackName("");
      setFeedbackEmail("");
      setFeedbackMessage("");
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground py-14">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="ENTHUSIASM" className="w-8 h-8" />
              <span className="font-heading font-bold text-lg">ENTHUSIASM</span>
            </div>
            <p className="text-primary-foreground/60 text-sm">
              Human-powered tech education for everyone.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">QUICK LINKS</h4>
            <div className="flex flex-col gap-2">
              <button onClick={() => scrollTo("features")} className="text-primary-foreground/60 hover:text-primary-foreground text-left text-sm transition-colors">
                Features
              </button>
              <button onClick={() => scrollTo("pricing")} className="text-primary-foreground/60 hover:text-primary-foreground text-left text-sm transition-colors">
                Pricing
              </button>
              <button onClick={() => scrollTo("faq")} className="text-primary-foreground/60 hover:text-primary-foreground text-left text-sm transition-colors">
                FAQ
              </button>
              <Link to="/testimony" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">
                Share Testimony
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">CONTACT US</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="mailto:enthusiasm.connect@gmail.com"
                className="flex items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                <Mail size={16} />
                enthusiasm.connect@gmail.com
              </a>
              <a
                href="https://wa.me/2348101350792"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                <Phone size={16} />
                +234 810 135 0792
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">SEND US FEEDBACK</h4>
            <form onSubmit={handleFeedback} className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Your name"
                value={feedbackName}
                onChange={(e) => setFeedbackName(e.target.value)}
                required
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-md px-3 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={feedbackEmail}
                onChange={(e) => setFeedbackEmail(e.target.value)}
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-md px-3 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <textarea
                placeholder="Your feedback..."
                value={feedbackMessage}
                onChange={(e) => setFeedbackMessage(e.target.value)}
                required
                rows={3}
                className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-md px-3 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-1 focus:ring-accent resize-none"
              />
              <button
                type="submit"
                disabled={sending}
                className="flex items-center justify-center gap-2 bg-accent text-accent-foreground font-semibold rounded-md px-4 py-2 text-sm hover:bg-accent/90 transition-colors disabled:opacity-50"
              >
                <Send size={14} />
                {sending ? "Sending..." : "Send Feedback"}
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-sm text-primary-foreground/50">
          © 2026 ENTHUSIASM. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
