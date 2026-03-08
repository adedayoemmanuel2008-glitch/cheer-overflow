import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Send, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import logo from "@/assets/enthusiasm-logo.png";

const testimonySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  phone_number: z.string().trim().min(7, "Valid phone number is required").max(20),
  course: z.string().trim().min(1, "Course/skill learned is required").max(100),
  message: z.string().trim().min(10, "Testimony must be at least 10 characters").max(1000),
});

const Testimony = () => {
  const [form, setForm] = useState({ name: "", email: "", phone_number: "", course: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = testimonySchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    const { error } = await supabase.from("testimonies").insert({
      name: result.data.name,
      email: result.data.email,
      phone_number: result.data.phone_number,
      course: result.data.course,
      message: result.data.message,
    });
    setLoading(false);

    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <CheckCircle className="mx-auto text-accent mb-6" size={64} />
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Thank You!</h1>
          <p className="text-muted-foreground mb-8">
            Your testimony has been submitted and will be reviewed by our team. Once approved, it will appear on our website!
          </p>
          <Button variant="hero" asChild>
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-2xl py-12 px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <img src={logo} alt="ENTHUSIASM" className="w-8 h-8" />
          <span className="font-heading font-bold text-lg text-foreground">ENTHUSIASM</span>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3 mt-6">
          Share Your <span className="text-gradient">Testimony</span>
        </h1>
        <p className="text-muted-foreground mb-10">
          Tell us how ENTHUSIASM has impacted your learning journey. Your story could inspire others!
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Your Name *</label>
            <Input
              placeholder="e.g. Daniel"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
            <Input
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
            <Input
              type="tel"
              placeholder="e.g. 08101350792"
              value={form.phone_number}
              onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
              className={errors.phone_number ? "border-destructive" : ""}
            />
            {errors.phone_number && <p className="text-destructive text-sm mt-1">{errors.phone_number}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Course / Skill Learned *</label>
            <Input
              placeholder="e.g. Web Development, Video Editing"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className={errors.course ? "border-destructive" : ""}
            />
            {errors.course && <p className="text-destructive text-sm mt-1">{errors.course}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Your Testimony *</label>
            <Textarea
              placeholder="Share how ENTHUSIASM helped you..."
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={errors.message ? "border-destructive" : ""}
            />
            {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
            <p className="text-xs text-muted-foreground mt-1">{form.message.length}/1000</p>
          </div>

          <Button type="submit" variant="hero" size="lg" disabled={loading} className="w-full">
            {loading ? "Submitting..." : <>Submit Testimony <Send className="ml-1" size={18} /></>}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Testimony;
