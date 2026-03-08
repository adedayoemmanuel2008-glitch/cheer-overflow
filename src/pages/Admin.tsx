import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, X, Eye, Clock, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/enthusiasm-logo.png";

const ADMIN_PASSWORD = undefined; // We'll use a simple password gate

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<"pending" | "approved">("pending");
  const queryClient = useQueryClient();

  const { data: testimonies, isLoading } = useQuery({
    queryKey: ["admin-testimonies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonies")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: authenticated,
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, approved }: { id: string; approved: boolean }) => {
      const { error } = await supabase
        .from("testimonies")
        .update({ approved })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-testimonies"] });
      queryClient.invalidateQueries({ queryKey: ["approved-testimonies"] });
      toast.success("Testimony updated!");
    },
    onError: () => toast.error("Failed to update testimony."),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("testimonies")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-testimonies"] });
      toast.success("Testimony deleted.");
    },
    onError: () => toast.error("Failed to delete testimony."),
  });

  // Simple password gate — not a real auth system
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
              // Check against edge function or hardcoded for now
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
  const displayed = tab === "pending" ? pending : approved;

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl py-8 px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <h1 className="font-heading text-3xl font-bold text-foreground mb-6">
          Testimony <span className="text-gradient">Dashboard</span>
        </h1>

        <div className="flex gap-3 mb-6">
          <Button
            variant={tab === "pending" ? "hero" : "outline"}
            size="sm"
            onClick={() => setTab("pending")}
          >
            <Clock size={16} className="mr-1" /> Pending ({pending.length})
          </Button>
          <Button
            variant={tab === "approved" ? "hero" : "outline"}
            size="sm"
            onClick={() => setTab("approved")}
          >
            <CheckCircle size={16} className="mr-1" /> Approved ({approved.length})
          </Button>
        </div>

        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : displayed.length === 0 ? (
          <p className="text-muted-foreground">No {tab} testimonies.</p>
        ) : (
          <div className="space-y-4">
            {displayed.map((t) => (
              <div key={t.id} className="bg-card border border-border rounded-xl p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="font-heading font-bold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.email} • {t.phone_number} • {t.course ?? "No course"}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(t.created_at).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-muted-foreground text-sm mb-4 italic">"{t.message}"</p>
                <div className="flex gap-2">
                  {!t.approved && (
                    <Button
                      size="sm"
                      variant="hero"
                      onClick={() => updateMutation.mutate({ id: t.id, approved: true })}
                      disabled={updateMutation.isPending}
                    >
                      <Check size={16} className="mr-1" /> Approve
                    </Button>
                  )}
                  {t.approved && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateMutation.mutate({ id: t.id, approved: false })}
                      disabled={updateMutation.isPending}
                    >
                      Unapprove
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                    onClick={() => {
                      if (confirm("Delete this testimony permanently?")) {
                        deleteMutation.mutate(t.id);
                      }
                    }}
                    disabled={deleteMutation.isPending}
                  >
                    <X size={16} className="mr-1" /> Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
