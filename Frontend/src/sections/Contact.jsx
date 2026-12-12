import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/Button";

export const Contact = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const recipient = "robyetulprowork1234@gmail.com";
        const subject = `Portfolio inquiry from ${formData.name || "Website Visitor"}`;
        const body = (
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        const popup = window.open(gmailUrl, "_blank", "noopener,noreferrer");

        // Fallback for popup-blocked browsers or users without Gmail session.
        if (!popup) {
            window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }
    };

    return (
        <section id="contact" className="py-20 md:py-24 section-frame">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
                    <div className="space-y-6">
                        <p className="text-primary uppercase tracking-[0.2em] text-xs">
                            Contact
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Let&apos;s build something meaningful together.
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Feel free to reach out for collaborations, internships, or project ideas.
                            I respond quickly and enjoy discussing new challenges.
                        </p>
                        <div className="space-y-4">
                            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=robyetulprowork1234@gmail.com" target="_blank" rel="noreferrer" className="glass rounded-xl px-4 py-3 flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground hover-float break-all">
                                <span className="p-2 rounded-full glass">
                                    <Mail className="w-4 h-4 text-primary" />
                                </span>
                                robyetulprowork1234@gmail.com
                            </a>
                            <div className="glass rounded-xl px-4 py-3 flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground hover-float">
                                <span className="p-2 rounded-full glass">
                                    <Phone className="w-4 h-4 text-primary" />
                                </span>
                                +880 1795-243028
                            </div>
                            <div className="glass rounded-xl px-4 py-3 flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground hover-float">
                                <span className="p-2 rounded-full glass">
                                    <MapPin className="w-4 h-4 text-primary" />
                                </span>
                                Dhaka, Bangladesh
                            </div>
                        </div>
                    </div>

                    <form className="glass rounded-2xl p-6 space-y-4 contact-glow-card" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="name" className="text-sm text-muted-foreground">Full Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your name"
                                className="mt-2 w-full rounded-xl bg-surface/80 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 focus:border-primary/60 hover:border-primary/40"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="text-sm text-muted-foreground">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="mt-2 w-full rounded-xl bg-surface/80 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 focus:border-primary/60 hover:border-primary/40"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="text-sm text-muted-foreground">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                required
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell me about your project..."
                                className="mt-2 w-full rounded-xl bg-surface/80 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none transition-all duration-300 focus:border-primary/60 hover:border-primary/40"
                            />
                        </div>
                        <Button size="lg" className="w-full" type="submit">
                            Send Message
                        </Button>
                    </form>
                </div>

            </div>
        </section>
    );
};
