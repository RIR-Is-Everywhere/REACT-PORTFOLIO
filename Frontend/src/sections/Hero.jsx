import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

export const Hero = () => {
    const roles = ["Web Development Engineer", "Machine Learning Engineer", "Software Quality Assurance"];
    const [roleIndex, setRoleIndex] = useState(0);
    const [typedRole, setTypedRole] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    const dots = Array.from({ length: 30 }, (_, i) => {
        const left = (i * 17) % 100;
        const top = (i * 29) % 100;
        const duration = 15 + (i % 10) * 1.8;
        const delay = (i % 6) * 0.6;
        return { left, top, duration, delay };
    });

    useEffect(() => {
        const currentRole = roles[roleIndex];
        const typingSpeed = isDeleting ? 60 : 110;
        const holdDelay = 1200;

        const timer = setTimeout(() => {
            if (!isDeleting && typedRole === currentRole) {
                setIsDeleting(true);
                return;
            }

            if (isDeleting && typedRole === "") {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
                return;
            }

            setTypedRole((prev) =>
                isDeleting
                    ? currentRole.slice(0, Math.max(prev.length - 1, 0))
                    : currentRole.slice(0, prev.length + 1)
            );
        }, !isDeleting && typedRole === currentRole ? holdDelay : typingSpeed);

        return () => clearTimeout(timer);
    }, [typedRole, isDeleting, roleIndex]);

    return (
        <section className="relative min-h-[100svh] flex items-center overflow-hidden section-frame">
            {/* Background gradient */}
            <div className="absolute inset-0">
                <img src="/hero-bg.jpg"
                    alt="Hero image"
                    className="w-full h-full object-cover opacity-40"/>

                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
            </div>
            {/* Green Dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {dots.map((dot, i) => (
                    <div key={i} className="absolute w-1.5 h-1.5 rounded-full opacity-60"
                    style={{
                        backgroundColor: "#0fa3a9",
                        left:`${dot.left}%`,
                        top:`${dot.top}%`,
                        animation: `slow-drift ${dot.duration}s ease-in-out infinite`,
                        animationDelay: `${dot.delay}s`,
                    }}/>
                ))}
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                    {/* left column - text Content */}
                    <div className="space-y-8">
                        <div className="animate-fade-in">
                            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl sm:rounded-full glass text-xs sm:text-sm text-primary">
                                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                Every Problem Sparks a Solution Through Code.
                            </span>
                        </div>

                        {/* Headline */}
                        <div className="space-y-4">
                            <p className="text-base sm:text-lg md:text-2xl font-bold text-primary glow-text animate-fade-in animate-delay-100 min-h-7 sm:min-h-8">
                                {" "}
                                <span className="text-primary glow-text">{typedRole}</span>
                                <span className="typing-cursor text-primary">|</span>
                            </p>
                            {/* Edit your main hero title/subtitle text here. */}
                            <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-6xl font-bold leading-tight animate-fade-in animate-delay-100">
                                Where Ideas <span className="text-primary glow-text"> Arise</span>
                                <br/>
                                <span className="text-primary glow-text font-normal">
                                    Code Creates, and
                                </span>
                                <br />
                                <span className="font-serif italic font-normal text-white">
                                    The World Transforms.
                                </span>
                            </h1>
                            <p className="text-base sm:text-lg text-muted-foreground max-w-lg animate-fade-in animate-delay-200">
                                Hi, I’m Robyetul Islam. I’m passionate about Web development, machine learning, and web technologies.
                                I enjoy building real-world projects and solving problems through code.
                                My goal is to create effective solutions and ensure high-quality software that makes an impact.
                            </p>
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                            <a href="#contact">
                                <Button size="lg">
                                    Contact Me <ArrowRight className="w-5 h-5" />
                                </Button>
                            </a>
                            <AnimatedBorderButton href="/Robyetul_Islam_Full_Stack_Software_Engineer.pdf" />
                        </div>
                        {/* Social Links */}
                        {/* Update these links with your real social URLs. */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 animate-fade-in animate-delay-400">
                            <span className="text-sm text-muted-foreground">Follow Me</span>
                            {[
                                { icon: Github, href: "https://github.com/RIR-Is-Everywhere" },
                                { icon: Linkedin, href: "https://www.linkedin.com/in/robyetul-islam/" },
                            ].map((social, idx) => (
                                <a key={idx} href={social.href} target="_blank" rel="noreferrer" className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300">
                                    {<social.icon className="w-5 h-5" />}
                                </a>
                            ))}
                        </div>
                    </div>
                    {/* right column - profile image */}
                    <div className="flex justify-center lg:justify-end mt-4 lg:mt-0">
                        {/* Profile Image */}
                        {/* Change /public/Profile.jpg to your own profile photo file. */}
                        <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md">
                            <div className="profile-float">
                                <span className="profile-glow" />
                                <div className="profile-drop">
                                    <img
                                        src="/Profile.jpg"
                                        alt="Robyetul Islam"
                                        className="profile-img"
                                    />
                                </div>
                            </div>

                            {/* floating badge */}
                            <div className="absolute -bottom-4 -right-1 sm:-right-3 glass rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 animate-float">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-xs sm:text-sm font-medium">
                                        Available for work
                                    </span>
                                </div>
                            </div>
                            {/* stats badge */}
                            <div className="absolute -top-4 -left-1 sm:-left-3 glass rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 animate-float animate-delay-500">
                                <div className="text-xl sm:text-2xl font-bold text-primary">1+</div>
                                <div className="text-xs text-muted-foreground">Years Exp.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1.5, duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <span className="text-xs uppercase tracking-wider">Scroll to explore</span>
                <motion.div
                    className="w-1.5 h-1.5 border-2 border-primary rounded-full flex justify-center pt-0.5"
                    animate={{ scaleY: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <motion.div className="w-0.5 h-2 bg-primary rounded-full" animate={{ y: [0, 8, 0] }} transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }} />
                </motion.div>
            </motion.div>
        </section>
    );
};