import { Code2, Brain, Sparkles, BadgeCheck } from "lucide-react";

// Edit or add skills in these arrays. Icon URLs should point to valid images.
const fullStackSkills = [
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
];

const mlSkills = [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
    { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
    { name: "scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
    { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
    { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
    { name: "Jupyter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
    { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
    { name: "Matplotlib", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg" },
    { name: "Keras", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/keras/keras-original.svg" },
];

// Edit highlight cards shown in About section.
const highlights = [
    {
        icon: Code2,
        title: "Full-Stack Builder",
        text: "I design, build, and ship polished products with strong UX and reliable APIs.",
    },
    {
        icon: Brain,
        title: "ML + Web",
        text: "I blend intelligent systems with interactive interfaces to solve real problems.",
    },
    {
        icon: Sparkles,
        title: "Quality-First",
        text: "Clean architecture, careful testing, and performance-aware UI components.",
    },
];

export const About = () => {
    return (
        <section id="about" className="py-16 sm:py-20 md:py-24 relative section-frame">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
                    <div className="space-y-6 min-w-0">
                        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-xs sm:text-sm text-primary">
                            <BadgeCheck className="w-5 h-5 text-primary" />
                            About Me
                        </div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                            Building dependable digital products with a focus on clarity and impact.
                        </h2>
                        {/* Edit your summary paragraph here. */}
                        <p className="text-muted-foreground text-base sm:text-lg">
                            I am Robyetul Islam, a final-year CSE student specializing in Web Development
                            and Machine Learning. I enjoy turning complex requirements into clean,
                            scalable solutions and intuitive user experiences.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {highlights.map((item) => (
                                <div key={item.title} className="glass rounded-xl p-4 sm:p-5 space-y-3 glow-float-card">
                                    <item.icon className="w-6 h-6 text-primary" />
                                    <h3 className="font-semibold">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-6 min-w-0">
                        <div className="glass-strong rounded-2xl p-4 sm:p-6 space-y-6">
                            <h3 className="text-xl font-semibold">Core Skills</h3>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                        Full-Stack Development
                                    </p>
                                    <div className="skills-marquee w-full min-w-0">
                                        <div className="skills-track">
                                            {fullStackSkills.concat(fullStackSkills).map((skill, idx) => (
                                                <span key={`${skill.name}-${idx}`} className="skill-chip">
                                                    <img src={skill.icon} alt={skill.name} />
                                                    {skill.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                        ML Engineer
                                    </p>
                                    <div className="skills-marquee w-full min-w-0">
                                        <div className="skills-track skills-track-faster">
                                            {mlSkills.concat(mlSkills).map((skill, idx) => (
                                                <span key={`${skill.name}-${idx}`} className="skill-chip">
                                                    <img src={skill.icon} alt={skill.name} />
                                                    {skill.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Edit these numbers/stats to match your profile. */}
                            <div className="glass rounded-xl p-4 sm:p-5">
                                <div className="text-2xl sm:text-3xl font-bold text-primary">10+</div>
                                <div className="text-sm text-muted-foreground">Projects </div>
                            </div>
                            <div className="glass rounded-xl p-4 sm:p-5">
                                <div className="text-2xl sm:text-3xl font-bold text-primary">1</div>
                                <div className="text-sm text-muted-foreground">Research &amp; Thesis</div>
                            </div>
                            <div className="glass rounded-xl p-4 sm:p-5">
                                <div className="text-2xl sm:text-3xl font-bold text-primary">6+</div>
                                <div className="text-sm text-muted-foreground">Months Experience</div>
                            </div>
                            <div className="glass rounded-xl p-4 sm:p-5">
                                <div className="text-2xl sm:text-3xl font-bold text-primary">24/7</div>
                                <div className="text-sm text-muted-foreground">Learning Mindset</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
