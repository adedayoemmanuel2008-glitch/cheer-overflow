import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/enthusiasm-logo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="ENTHUSIASM Logo"
            className="w-10 h-10 transition-transform hover:rotate-12 hover:scale-110"
          />
          <span className="font-heading font-bold text-xl text-foreground">
            ENTHUSIASM
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo("features")} className="text-muted-foreground font-medium hover:text-foreground transition-colors">
            Features
          </button>
          <button onClick={() => scrollTo("pricing")} className="text-muted-foreground font-medium hover:text-foreground transition-colors">
            Pricing
          </button>
          <button onClick={() => scrollTo("faq")} className="text-muted-foreground font-medium hover:text-foreground transition-colors">
            FAQ
          </button>
          <Link
            to="/testimony"
            className="bg-accent text-accent-foreground px-5 py-2 rounded-lg font-semibold hover:bg-accent/90 transition-colors shadow-glow"
          >
            Share Testimony
          </Link>
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-card border-b border-border px-6 pb-4 flex flex-col gap-3">
          <button onClick={() => scrollTo("features")} className="text-muted-foreground font-medium hover:text-foreground py-2 text-left">
            Features
          </button>
          <button onClick={() => scrollTo("pricing")} className="text-muted-foreground font-medium hover:text-foreground py-2 text-left">
            Pricing
          </button>
          <button onClick={() => scrollTo("faq")} className="text-muted-foreground font-medium hover:text-foreground py-2 text-left">
            FAQ
          </button>
          <Link
            to="/testimony"
            onClick={() => setMenuOpen(false)}
            className="bg-accent text-accent-foreground px-5 py-2 rounded-lg font-semibold text-center"
          >
            Share Testimony
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
