import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import logo from "@/assets/enthusiasm-logo.png";

const Footer = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-primary-foreground py-14">
      <div className="container">
        <div className="grid sm:grid-cols-3 gap-10">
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
        </div>
        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-sm text-primary-foreground/50">
          © 2026 ENTHUSIASM. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
