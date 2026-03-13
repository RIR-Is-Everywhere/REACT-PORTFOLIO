import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github, X } from "lucide-react";
import { Button } from "@/components/Button";
import { Footer } from "@/layout/Footer";
import { HomeButton } from "@/layout/HomeButton";

const folderImages = (folder, files) =>
    files.map((file) => encodeURI(`/projects/${folder}/${file}`));

const getProjectCover = (project) => project.images?.[0] || "/projects/algo-project-1.png";

// Add/edit projects here. Keep each project's images in its own folder when possible.
const projects = [
    {
        id: "War-space-python-game",
        title: "War Space Game",
        description:
            "This project is a War Space Game built with Python where players control a spaceship and fight enemies in space. The game includes shooting mechanics, enemy attacks, and exciting gameplay. I also created custom sound effects using Python to make the game more immersive and dynamic for players.",
        images: folderImages("space-war", [
            "space-war-image-1.png",
            "space-war-image-2.png",
            "space-war-image-3.png",
            "space-war-image-4.png",
            "space-war-image-5.png",
        ]),
        stack: ["Python"],
        github: "https://github.com/RIR-Is-Everywhere",
        demo: "https://github.com/RIR-Is-Everywhere",
    },
    {
        id: "Reaction-test-code-rir",
        title: "Reaction Test ",
        description:
            "Reaction Test is a simple web game that measures how fast you react. When a shape or color appears on the screen, you must click it as quickly as possible. The site then calculates your reaction time in milliseconds and shows how fast your reflexes are. It's a fun way to test and improve your reaction speed.",
        images: folderImages("speed-test", [
            "reaction-test-img-1.png",
            "reaction-test-img-2.png",
            "reaction-test-img-3.png",


        ]),
        stack: ["html", "css", "javascript"],
        github: "https://github.com/RIR-Is-Everywhere",
        demo: "https://reaction-test-code-rir.netlify.app/",
    },
    {
        id: "1ms Esports",
        title: "1ms Esports",
        description:
            "1MS Esports is a modern esports clothing brand website built using React.js, Vite, Tailwind CSS, and Firebase. The platform showcases stylish gaming-inspired apparel, providing a fast, responsive, and user-friendly experience for esports fans and gamers. Firebase is used for backend services such as authentication and data management, ensuring smooth performance and scalability.",
        images: folderImages("1ms-esports", [
            "1ms-img-1.png",
            "1ms-img-2.png",
            "1ms-img-3.png",
            "1ms-img-4.png",
        ]),
        stack: ["React" , "Tailwind", "Vite", "Firebase"],
        github: "https://github.com/RIR-Is-Everywhere/Scan-Images",
    },
    {
        id: "Aim-trainer",
        title: "Aim Trainer",
        description:
            "This is a browser-based Aim Trainer game where players click targets as quickly and accurately as possible to improve their aiming speed, reaction time, and mouse accuracy. The game tracks performance and challenges users to react faster and hit more targets within a limited time. Aim trainers are commonly used to practice skills needed in FPS games and improve hand-eye coordination.",
        images: folderImages("aim-trainer", [
            "aim-t-img-1.png",
            "aim-t-img-2.png",
            "aim-t-img-3.png",
            "aim-t-img-4.png",
        ]),
        stack: ["html", "css", "javascript"],
        github: "https://github.com/RIR-Is-Everywhere",
        demo: "https://aim-trainer-code-rir.netlify.app/",
    },
    {
        id: "Scan-images",
        title: "Scan Images",
        description:
            "Image Identifier is a simple AI-based web application that can recognize images using a Convolutional Neural Network (CNN) model. Users can upload an image, and the system predicts what the image contains.",
        images: folderImages("scan-images", [
            "scan-img-1.png",
            "scan-img-2.png",
            "scan-img-3.png",
        ]),
        stack: ["html", "css", "javascript", "Python (Backend)", "CNN model using TensorFlow"],
        github: "https://github.com/RIR-Is-Everywhere/Scan-Images",
    },
    {
        id: "rir-chatbot",
        title: "RIR Chat Bot",
        description:
            "Conversational assistant with retrieval-augmented generation and contextual memory.",
        images: ["/projects/rir-chat-bot.png"],
        stack: ["Python", "LangChain", "Vector DB"],
        github: "https://github.com/RIR-Is-Everywhere",
        demo: "https://github.com/RIR-Is-Everywhere",
    },
    {
        id: "health-assistant",
        title: "Healthcare Assistant",
        description:
            "AI-powered helper for symptom triage, appointment hints, and wellness insights.",
        images: ["/projects/health-care-assistant-py.png"],
        stack: ["Python", "NLP", "Flask"],
        github: "https://github.com/RIR-Is-Everywhere",
        demo: "https://github.com/RIR-Is-Everywhere",
    },
    {
        id: "dx-ball",
        title: "DX Ball Game",
        description:
            "Retro arcade game rebuilt with modern UI polish and smooth physics.",
        images: ["/projects/dx-ball-game.png"],
        stack: ["JavaScript", "Canvas", "Game Dev"],
        github: "https://github.com/RIR-Is-Everywhere",
        demo: "https://github.com/RIR-Is-Everywhere",
    },
    {
        id: "project-ai",
        title: "Project AI",
        description:
            "Research-driven AI prototype exploring optimization and prediction workflows.",
        images: ["/projects/project-ai.png"],
        stack: ["Python", "ML", "Research"],
        github: "https://github.com/RIR-Is-Everywhere",
        demo: "https://github.com/RIR-Is-Everywhere",
    },
    {
        id: "algo-visualizer",
        title: "Algorithm Visualizer",
        description:
            "Interactive algorithms learning tool with step-by-step animations.",
        images: ["/projects/algo-project-1.png"],
        stack: ["React", "Data Viz", "Teaching"],
        github: "https://github.com/RIR-Is-Everywhere",
        demo: "https://github.com/RIR-Is-Everywhere",
    },
];

export const Projects = () => {
    const [activeProject, setActiveProject] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const featuredProjects = projects.slice(0, 3);
    const activeGallery = activeProject?.images || [];
    const galleryLength = activeGallery.length;

    const showPrevImage = () => {
        if (galleryLength < 2) return;
        setActiveImageIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
    };

    const showNextImage = () => {
        if (galleryLength < 2) return;
        setActiveImageIndex((prev) => (prev + 1) % galleryLength);
    };

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setActiveProject(null);
            }
            if (event.key === "ArrowLeft" && galleryLength > 1) {
                setActiveImageIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
            }
            if (event.key === "ArrowRight" && galleryLength > 1) {
                setActiveImageIndex((prev) => (prev + 1) % galleryLength);
            }
        };

        if (activeProject) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleEscape);
        }

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleEscape);
        };
    }, [activeProject, galleryLength]);

    return (
        <>
        <section id="projects" className="py-20 md:py-24 bg-secondary/40 section-frame">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
                    <div className="space-y-3">
                        <p className="text-primary uppercase tracking-[0.2em] text-xs">
                            Featured Projects
                        </p>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold glow-text">
                            Selected work that blends engineering with impact.
                        </h2>
                    </div>
                    <a
                        href="https://github.com/RIR-Is-Everywhere"
                        className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-2"
                    >
                        View all on GitHub <ExternalLink className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Card layout settings:
                        - columns: grid-cols-1 md:grid-cols-3
                        - spacing: gap-4
                        - image height: h-90 (inside img className)
                    */}
                    {featuredProjects.map((project, index) => (
                        <article key={`${project.id}-${index}`} className="glass rounded-2xl group glow-float-card h-full flex flex-col">
                            <button
                                type="button"
                                className="overflow-hidden rounded-t-2xl cursor-zoom-in relative"
                                onClick={() => {
                                    setActiveProject(project);
                                    setActiveImageIndex(0);
                                }}
                                aria-label={`Open ${project.title} image`}
                            >
                                <img
                                    src={getProjectCover(project)}
                                    alt={project.title}
                                    className="w-full h-52 sm:h-64 md:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {project.images?.length > 1 && (
                                    <span className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs bg-background/80 border border-border text-foreground">
                                        {project.images.length} images
                                    </span>
                                )}
                            </button>
                            <div className="p-4 sm:p-7 space-y-2 flex flex-col flex-1">
                                <h3 className="text-xl font-semibold">{project.title}</h3>
                                <p className="text-sm text-muted-foreground project-card-description">{project.description}</p>
                                <div className="flex flex-wrap gap-2 min-h-[2.25rem]">
                                    {project.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-4 py-1 text-xs rounded-full bg-surface border border-border text-muted-foreground"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-3 pt-2 mt-auto">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                                    >
                                        <Github className="w-4 h-4" /> Code
                                    </a>
                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                                        >
                                            <ExternalLink className="w-4 h-4" /> Live
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-5 flex justify-center">
                    <a href="/projects">
                        <Button size="lg" className="glow-home-btn">
                            Show More Projects
                        </Button>
                    </a>
                </div>
            </div>
        </section>
        {activeProject && (
            <div
                className="fixed inset-0 z-[100] bg-background/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
                onClick={() => setActiveProject(null)}
            >
                <div
                    className="relative glass-strong rounded-2xl overflow-hidden max-w-5xl w-full"
                    onClick={(event) => event.stopPropagation()}
                >
                    <button
                        type="button"
                        className="absolute top-3 right-3 z-10 p-2 rounded-full glass hover-float"
                        onClick={() => setActiveProject(null)}
                        aria-label="Close image popout"
                    >
                        <X className="w-5 h-5" />
                    </button>
                    <img
                        src={activeGallery[activeImageIndex]}
                        alt={activeProject.title}
                        className="w-full max-h-[80vh] object-contain bg-black/20"
                    />
                    {activeGallery.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={showPrevImage}
                                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full glass hover-float"
                                aria-label={`Show previous image of ${activeProject.title}`}
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                type="button"
                                onClick={showNextImage}
                                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full glass hover-float"
                                aria-label={`Show next image of ${activeProject.title}`}
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </>
                    )}
                    {activeGallery.length > 1 ? (
                        <div className="p-4 border-t border-border/60">
                            <div className="flex flex-wrap gap-3">
                                {activeGallery.map((image, index) => (
                                    <button
                                        type="button"
                                        key={image + index}
                                        onClick={() => setActiveImageIndex(index)}
                                        className={`rounded-lg overflow-hidden border-2 transition-all ${
                                            activeImageIndex === index
                                                ? "border-primary"
                                                : "border-border hover:border-primary/60"
                                        }`}
                                        aria-label={`Show image ${index + 1} of ${activeProject.title}`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${activeProject.title} preview ${index + 1}`}
                                            className="w-20 h-14 object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="p-4 border-t border-border/60">
                            <p className="text-sm text-muted-foreground">
                                More project images coming soon. Add them in <code>images: []</code>.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-3">
                                {[1, 2, 3].map((slot) => (
                                    <div
                                        key={slot}
                                        className="w-20 h-14 rounded-lg border border-dashed border-border bg-surface/60 flex items-center justify-center text-[10px] text-muted-foreground"
                                    >
                                        Empty
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <div className="p-4 sm:p-6 border-t border-border/60">
                        <h3 className="text-lg sm:text-xl font-semibold">{activeProject.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{activeProject.description}</p>
                    </div>
                </div>
            </div>
        )}
        </>
    );
};

export const ProjectsPage = () => {
    const [activeProject, setActiveProject] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const activeGallery = activeProject?.images || [];
    const galleryLength = activeGallery.length;

    const showPrevImage = () => {
        if (galleryLength < 2) return;
        setActiveImageIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
    };

    const showNextImage = () => {
        if (galleryLength < 2) return;
        setActiveImageIndex((prev) => (prev + 1) % galleryLength);
    };

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setActiveProject(null);
            }
            if (event.key === "ArrowLeft" && galleryLength > 1) {
                setActiveImageIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
            }
            if (event.key === "ArrowRight" && galleryLength > 1) {
                setActiveImageIndex((prev) => (prev + 1) % galleryLength);
            }
        };

        if (activeProject) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleEscape);
        }

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleEscape);
        };
    }, [activeProject, galleryLength]);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <HomeButton />
            <section className="py-20 md:py-24 bg-secondary/40 section-frame">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="space-y-3 mb-12">
                        <p className="text-primary uppercase tracking-[0.2em] text-xs">
                            All Projects
                        </p>
                        <h1 className="text-3xl md:text-4xl font-bold glow-text">
                            Complete project collection.
                        </h1>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {projects.map((project, index) => (
                            <article key={`${project.id}-${index}`} className="glass rounded-2xl group glow-float-card h-full flex flex-col">
                                <button
                                    type="button"
                                    className="overflow-hidden rounded-t-2xl cursor-zoom-in relative"
                                    onClick={() => {
                                        setActiveProject(project);
                                        setActiveImageIndex(0);
                                    }}
                                    aria-label={`Open ${project.title} image`}
                                >
                                    <img
                                        src={getProjectCover(project)}
                                        alt={project.title}
                                    className="w-full h-52 sm:h-64 md:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                    {project.images?.length > 1 && (
                                        <span className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs bg-background/80 border border-border text-foreground">
                                            {project.images.length} images
                                        </span>
                                    )}
                                </button>
                                <div className="p-4 sm:p-7 space-y-2 flex flex-col flex-1">
                                    <h3 className="text-xl font-semibold">{project.title}</h3>
                                    <p className="text-sm text-muted-foreground project-card-description">{project.description}</p>
                                    <div className="flex flex-wrap gap-2 min-h-[2.25rem]">
                                        {project.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-4 py-1 text-xs rounded-full bg-surface border border-border text-muted-foreground"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-3 pt-2 mt-auto">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                                        >
                                            <Github className="w-4 h-4" /> Code
                                        </a>
                                        {project.demo && (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                                            >
                                                <ExternalLink className="w-4 h-4" /> Live
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            {activeProject && (
                <div
                    className="fixed inset-0 z-[100] bg-background/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
                    onClick={() => setActiveProject(null)}
                >
                    <div
                        className="relative glass-strong rounded-2xl overflow-hidden max-w-5xl w-full"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 p-2 rounded-full glass hover-float"
                            onClick={() => setActiveProject(null)}
                            aria-label="Close image popout"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <img
                            src={activeGallery[activeImageIndex]}
                            alt={activeProject.title}
                            className="w-full max-h-[80vh] object-contain bg-black/20"
                        />
                        {activeGallery.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={showPrevImage}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full glass hover-float"
                                    aria-label={`Show previous image of ${activeProject.title}`}
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={showNextImage}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full glass hover-float"
                                    aria-label={`Show next image of ${activeProject.title}`}
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </>
                        )}
                        {activeGallery.length > 1 ? (
                            <div className="p-4 border-t border-border/60">
                                <div className="flex flex-wrap gap-3">
                                    {activeGallery.map((image, index) => (
                                        <button
                                            type="button"
                                            key={image + index}
                                            onClick={() => setActiveImageIndex(index)}
                                            className={`rounded-lg overflow-hidden border-2 transition-all ${
                                                activeImageIndex === index
                                                    ? "border-primary"
                                                    : "border-border hover:border-primary/60"
                                            }`}
                                            aria-label={`Show image ${index + 1} of ${activeProject.title}`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${activeProject.title} preview ${index + 1}`}
                                                className="w-20 h-14 object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="p-4 border-t border-border/60">
                                <p className="text-sm text-muted-foreground">
                                    More project images coming soon. Add them in <code>images: []</code>.
                                </p>
                                <div className="mt-3 flex flex-wrap gap-3">
                                    {[1, 2, 3].map((slot) => (
                                        <div
                                            key={slot}
                                            className="w-20 h-14 rounded-lg border border-dashed border-border bg-surface/60 flex items-center justify-center text-[10px] text-muted-foreground"
                                        >
                                            Empty
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        <div className="p-4 sm:p-6 border-t border-border/60">
                            <h3 className="text-lg sm:text-xl font-semibold">{activeProject.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{activeProject.description}</p>
                        </div>
                    </div>
                </div>
            )}
            <Footer />
        </main>
    );
};
