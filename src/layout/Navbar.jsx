import { Button } from "../components/Button";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

// Edit navbar items here (text, link, and whether it opens in new tab).
const navLinks = [
    {href: "#about", label: "About"},
    {href: "/projects", label: "Projects"},
    {href: "#experience", label: "Experience"},
    {href: "/help", label: "Help"},
    {href: "/certificates", label: "Certificates"},
    {href: "#contact", label: "Contact"},
];
export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileMenuOpen]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMobileMenuOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
        <nav className="container mx-auto px-4 sm:px-6 py-2.5 glass-strong rounded-2xl md:rounded-full flex items-center justify-between">
            <a href="#" className="text-xl font-bold tracking-tight hover:text-primary">
                Code<span className="text-primary">_</span>RIR
            </a>
            {/* Deskt Nav*/}
            <div className="hidden md:flex items-center gap-1">
                <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
                    {navLinks.map((link, index) => (
                       <a
                           href={link.href}
                           key={index}
                           target={link.newTab ? "_blank" : undefined}
                           rel={link.newTab ? "noreferrer" : undefined}
                           className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
                       >
                           {link.label}
                       </a>
                    ))}
                </div>
            </div>

            {/* CTA button */}
            {/* Edit this button target/text for your main call-to-action. */}
            <div className="hidden md:flex items-center gap-2">
                <button
                    type="button"
                    onClick={toggleTheme}
                    className="p-2 text-foreground rounded-full glass hover:bg-surface/70 transition-colors"
                    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                >
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <a href="#contact">
                    <Button size="sm">Contact Me</Button>
                </a>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden p-2 text-foreground cursor-pointer rounded-lg hover:bg-surface/70 transition-colors"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
                {isMobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
            </button>
        </nav>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
            <div id="mobile-menu" className="md:hidden container mx-auto px-2 sm:px-3 mt-2 animate-fade-in">
            <div className="glass-strong rounded-2xl px-5 py-5 flex flex-col gap-2">
                {navLinks.map((link, index) => (
                       <a
                           href={link.href}
                           key={index}
                           target={link.newTab ? "_blank" : undefined}
                           rel={link.newTab ? "noreferrer" : undefined}
                           className="text-base text-muted-foreground hover:text-foreground py-2.5 px-2 rounded-lg hover:bg-surface/70"
                           onClick={() => setIsMobileMenuOpen(false)}
                       >
                        {link.label}
                       </a>
                    ))}
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="mt-1 inline-flex items-center justify-center gap-2 text-base text-foreground py-2.5 px-2 rounded-lg hover:bg-surface/70"
                        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    >
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        {theme === "dark" ? "Light mode" : "Dark mode"}
                    </button>
                    <a href="#contact" className="pt-1" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button>Contact Me</Button>
                    </a>
            </div>
        </div>
        )}
    </header>
    );
};
