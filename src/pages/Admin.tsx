import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, X, Clock, CheckCircle, MessageSquare, Users, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/enthusiasm-logo.png";

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [section, setSection] = useState<"testimonies" | "feedback" | "waitlist">("testimonies");
  const [testimonyTab, setTestimonyTab] = useState<"pending" | "approved">("pending");
  const queryClient = useQueryClient();

  const { data: testimonies, isLoading: loadingTestimonies } = useQuery({
    queryKey: ["admin-testimonies"],
    queryFn: async () => {
      const { data, error } = await supabase.from("testimonies").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: authenticated,
  });

  const { data: feedbacks, isLoading: loadingFeedback } = useQuery({
    queryKey: ["admin-feedback"],
    queryFn: async () => {
      const { data, error } = await supabase.from("feedback").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: authenticated,
  });

  const { data: waitlist, isLoading: loadingWaitlist } = useQuery({
    queryKey: ["admin-waitlist"],
    queryFn: async () => {
      const { data, error } = await supabase.from("waitlist").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: authenticated,
  });

  const updateTestimony = useMutation({
    mutationFn: async ({ id, approved }: { id: string; approved: boolean }) => {
      const { error } = await supabase.from("testimonies").update({ approved }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-testimonies"] });
      queryClient.invalidateQueries({ queryKey: ["approved-testimonies"] });
      toast.success("Testimony updated!");
    },
    onError: () => toast.error("Failed to update testimony."),
  });

  const deleteTestimony = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("testimonies").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-testimonies"] });
      toast.success("Testimony deleted.");
    },
    onError: () => toast.error("Failed to delete testimony."),
  });

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-sm w-full space-y-6">
          <div className="flex items-center gap-3 justify-center">
            <img src={logo} alt="ENTHUSIASM" className="w-8 h-8" />
            <span className="font-heading font-bold text-lg text-foreground">ADMIN</span>
          </div>
          <p className="text-center text-muted-foreground text-sm">Enter admin password to continue</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (password === "enthusiasm-admin-2026") {
                setAuthenticated(true);
              } else {
                toast.error("Incorrect password");
              }
            }}
            className="space-y-4"
          >
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <Button type="submit" variant="hero" className="w-full">
              Sign In
            </Button>
          </form>
        </div>
      </div>
    );
  }

  const pending = testimonies?.filter((t) => !t.approved) ?? [];
  const approved = testimonies?.filter((t) => t.approved) ?? [];

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-5xl py-8 px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <h1 className="font-heading text-3xl font-bold text-foreground mb-6">
          Admin <span className="text-gradient">Dashboard</span>
        </h1>

        {/* Section Navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Button
            variant={section === "testimonies" ? "hero" : "outline"}
            onClick={() => setSection("testimonies")}
          >
            <CheckCircle size={16} className="mr-2" /> Testimonies ({testimonies?.length ?? 0})
          </Button>
          <Button
            variant={section === "feedback" ? "hero" : "outline"}
            onClick={() => setSection("feedback")}
          >
            <MessageSquare size={16} className="mr-2" /> Feedback ({feedbacks?.length ?? 0})
          </Button>
          <Button
            variant={section === "waitlist" ? "hero" : "outline"}
            onClick={() => setSection("waitlist")}
          >
            <Users size={16} className="mr-2" /> Waitlist ({waitlist?.length ?? 0})
          </Button>
        </div>

        {/* TESTIMONIES SECTION */}
        {section === "testimonies" && (
          <>
            <div className="flex gap-3 mb-6">
              <Button size="sm" variant={testimonyTab === "pending" ? "hero" : "outline"} onClick={() => setTestimonyTab("pending")}>
                <Clock size={16} className="mr-1" /> Pending ({pending.length})
              </Button>
              <Button size="sm" variant={testimonyTab === "approved" ? "hero" : "outline"} onClick={() => setTestimonyTab("approved")}>
                <CheckCircle size={16} className="mr-1" /> Approved ({approved.length})
              </Button>
            </div>
            {loadingTestimonies ? (
              <p className="text-muted-foreground">Loading...</p>
            ) : (testimonyTab === "pending" ? pending : approved).length === 0 ? (
              <p className="text-muted-foreground">No {testimonyTab} testimonies.</p>
            ) : (
              <div className="space-y-4">
                {(testimonyTab === "pending" ? pending : approved).map((t) => (
                  <div key={t.id} className="bg-card border border-border rounded-xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <p className="font-heading font-bold text-foreground">{t.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {t.email} • {t.phone_number} • {t.course ?? "No course"}
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground">{new Date(t.created_at).toLocaleDateString()}</p>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 italic">"{t.message}"</p>
                    <div className="flex gap-2">
                      {!t.approved && (
                        <Button size="sm" variant="hero" onClick={() => updateTestimony.mutate({ id: t.id, approved: true })} disabled={updateTestimony.isPending}>
                          <Check size={16} className="mr-1" /> Approve
                        </Button>
                      )}
                      {t.approved && (
                        <Button size="sm" variant="outline" onClick={() => updateTestimony.mutate({ id: t.id, approved: false })} disabled={updateTestimony.isPending}>
                          Unapprove
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => { if (confirm("Delete this testimony permanently?")) deleteTestimony.mutate(t.id); }}
                        disabled={deleteTestimony.isPending}
                      >
                        <X size={16} className="mr-1" /> Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* FEEDBACK SECTION */}
        {section === "feedback" && (
          <>
            {loadingFeedback ? (
              <p className="text-muted-foreground">Loading...</p>
            ) : !feedbacks?.length ? (
              <p className="text-muted-foreground">No feedback yet.</p>
            ) : (
              <div className="space-y-4">
                {feedbacks.map((f) => (
                  <div key={f.id} className="bg-card border border-border rounded-xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <div>
                        <p className="font-heading font-bold text-foreground">{f.name}</p>
                        {f.email && (
                          <a href={`mailto:${f.email}`} className="text-xs text-accent hover:underline flex items-center gap-1">
                            <Mail size={12} /> {f.email}
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{new Date(f.created_at).toLocaleDateString()}</p>
                    </div>
                    <p className="text-muted-foreground text-sm italic">"{f.message}"</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* WAITLIST SECTION */}
        {section === "waitlist" && (
          <>
            {loadingWaitlist ? (
              <p className="text-muted-foreground">Loading...</p>
            ) : !waitlist?.length ? (
              <p className="text-muted-foreground">No one on the waitlist yet.</p>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-4">
                  People who want to be notified when the Pro plan launches. Reach out to them via email or phone.
                </p>
                <div className="space-y-3">
                  {waitlist.map((w) => (
                    <div key={w.id} className="bg-card border border-border rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-heading font-bold text-foreground">{w.name}</p>
                        <div className="flex flex-wrap gap-3 mt-1">
                          <a href={`mailto:${w.email}`} className="text-xs text-accent hover:underline flex items-center gap-1">
                            <Mail size={12} /> {w.email}
                          </a>
                          {w.phone_number && (
                            <a href={`tel:${w.phone_number}`} className="text-xs text-accent hover:underline flex items-center gap-1">
                              <Phone size={12} /> {w.phone_number}
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{new Date(w.created_at).toLocaleDateString()}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Admin;
