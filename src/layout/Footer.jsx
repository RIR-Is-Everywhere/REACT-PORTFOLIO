import { Github, Linkedin, Mail, Shield, Youtube } from "lucide-react";

const footerLinks = [
  { label: "About Me", href: "#about" },
  { label: "Portfolio", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "/certificates" },
  { label: "Help", href: "/help" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
  { label: "Gmail", href: "mailto:robyetulprowork1234@gmail.com", icon: Mail },
  { label: "GitHub", href: "https://github.com/RIR-Is-Everywhere", icon: Github },
  { label: "YouTube", href: "https://www.youtube.com/@Code_RIR", icon: Youtube },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-border bg-background/90">
      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_2fr_1fr] items-center">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-full glass">
              <Shield className="w-5 h-5 text-primary" />
            </span>
            <div className="text-lg font-semibold">
              Robyetul <span className="text-primary">Islam</span>
            </div>
          </div>

          <nav className="flex flex-wrap justify-start lg:justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-start lg:justify-end gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="p-2 rounded-xl glass hover-float"
                  aria-label={item.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-muted-foreground">
          <span className="text-primary">© {year}</span> Robyetul Islam. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
