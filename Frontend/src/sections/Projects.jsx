import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github, Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/Button";
import { Footer } from "@/layout/Footer";
import { HomeButton } from "@/layout/HomeButton";

const folderImages = (folder, files) =>
    files.map((file) => encodeURI(`/projects/${folder}/${file}`));

const getProjectCover = (project) => project.images?.[0] || "/projects/algo-project-1.png";

// Add/edit projects here. Keep each project's images in its own folder when possible.
const projects = [
          {
        id: "Code_RIR SaaS (VaultGuard)",
        title: "Code_RIR SaaS (VaultGuard)Full-Stack MERN",
        description:
            "Code_RIR SaaS (VaultGuard) is a production-deployed, multi-tenant Software-as-a-Service (SaaS) security platform and Developer API Gateway engineered with React, TypeScript, Node.js, Express, and MongoDB. Built with a defense-in-depth architecture inspired by the OWASP Top 10, it features SHA-256 hashed 6-digit Email OTP verification via Brevo HTTPS API, pre-registration disposable email & DNS MX record blocking, Argon2id password hashing, HttpOnly JWT sessions with CSRF protection, a Super Admin Control Center, self-destructing AES-256-GCM one-time secrets, and four live developer API microservices with 24/7 automated uptime monitoring.",
        images: folderImages("Code-RIR-SaaS", [
            "saas img 1.png",
            "saas img 2.png",
            "saas img 3.png",
            "saas img 4.png",
            "saas img 5.png",
            "saas img 6.png",
        ]),
        stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "RESTful API", "Argon2id", "AES-256-GCM", "JWT Auth", "Brevo Email API", "Git", "GitHub"],
        github: "https://github.com/RIR-Is-Everywhere/Secure-Saas-Platform",
        demo: "https://code-rir-saas-platform.vercel.app/",

    },   

      {
        id: "Full-Stack MERN",
        title: "1ms Shopping Full-Stack MERN E-Commerce Platform with AI Product Guide",
        description:
            "Developed a full-stack e-commerce web application built on the MERN stack (MongoDB, Express.js, React, Node.js) to provide a fast, uncluttered, and accessible online shopping experience for buyers while simplifying store management for small businesses.",
        images: folderImages("1ms shopping", [
            "1ms Shoping img 1.jpg",
            "1ms shoping img 2.jpg",
            "1ms shoping img 3.jpg",
            "1ms shoping img 4.jpg",
            "1ms shoping img 5.jpg",
        ]),
        stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "RESTful API", "AI Chatbot", "SteadFast Courier API", "Git", "GitHub"],
        github: "https://github.com/RIR-Is-Everywhere/System_Override_Aesthetic_Website",
    },
     {
        id: "System-Override-Aesthetic-Website",
        title: "System-Override",
        description:
            "System Override is a futuristic, cyberpunk-inspired web design project developed under the Code_RIR brand. It features a modern UI, immersive animations, interactive elements, creative data visualizations, and a bold digital aesthetic, showcasing advanced frontend design and development skills.",
        images: folderImages("System-Override", [
            "System ov img 1.png",
            "System ov img 2.png",
            "System ov img 3.png",
            "System ov img 4.png",
        ]),
        stack: ["Frontend Development", "React.js", "GSAP Animation", "Three.js", "UI/UX Design", "Responsive Design"],
        github: "https://github.com/RIR-Is-Everywhere/System_Override_Aesthetic_Website",
        demo: "https://system-override-aesthetic-website-r.vercel.app/",
    },
     {
        id: "Floca UI Replica (Frontend Task)",
        title: "Floca UI Replica",
        description:
            "Recreated a modern SaaS landing page as part of a software company’s frontend assessment, completed within a 2-day deadline. Focused on pixel-perfect design, responsive layout, and smooth UI interactions. This project demonstrates my ability to deliver high-quality frontend work under time constraints. Smooth interactive UI, Mobile-friendly layout.",
        images: folderImages("Floca-Replica", [
            "floca-replica-img-1.png",
            "floca-replica-img-2.png",
            "floca-replica-img-3.png",
            "floca-replica-img-4.png",
        ]),
        stack: ["React.js", "Tailwind CSS", "Three.js", "JavaScript", "Frontend Development", "UI/UX Design"],
        github: "https://github.com/RIR-Is-Everywhere/Floka_replica_task",
        demo: "https://flokareplicarir.netlify.app/",
    },
        {
        id: "FullStack-Ecommerce-Bazer",
        title: "FullStack Ecommerce Bazer",
        description:
            "A full-stack online grocery shopping platform inspired by Chaldal, offering fresh groceries, daily essentials, easy online ordering, secure payments, and doorstep delivery through a user-friendly interface.",
        images: folderImages("fullstack-eco-bazer", [
            "FUll stack shoping img 1.png",
            "FUll stack shoping img 2.png",
            "FUll stack shoping img 3.png",
            "FUll stack shoping img 4.png",
            "FUll stack shoping img 5.png",
            "FUll stack shoping img 6.png",
        ]),
        stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT Authentication", "REST API", "Stripe/SSLCommerz Payment Gateway"],
        github: "https://github.com/RIR-Is-Everywhere/Fulll-Stack-Ecommerce-",
        demo: "https://github.com/RIR-Is-Everywhere",
    },
            {
        id: "Full Stack Django",
        title: "Full Stack Tweeter with Django",
        description:
            "A production-ready Twitter-like social platform built with Django 5.2, featuring real-time messaging, user profiles, posts/tweets, and a responsive mobile-first UI. Includes professional deployment with Docker, Nginx, Gunicorn, PostgreSQL, Redis, CI/CD via GitHub Actions, and security hardening (CSP, HSTS, rate limiting, brute-force protection).",
        images: folderImages("FullStack Django", [
            "Django img 1.png",
            "Django img 2.png",
            "Django img 3.png",
            "Django img 4.png"
        ]),
        stack: ["Python", "Django 5.2", "PostgreSQL", "Redis", "HTML/CSS", "JavaScript", "Docker", "Docker Compose", "Gunicorn", "Nginx", "WhiteNoise", "GitHub Actions", "Pytest", "Sentry", "Django-Axes"],
        github: "https://github.com/RIR-Is-Everywhere/Django-Fullstack",
    },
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
        stack: ["Python", "Pygame", "NumPy", "Custom Audio Effects"],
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
        stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "css", "javascript"],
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
        id: "Converter App",
        title: "All in One Image Converter ",
        description:
            "Built a sleek, standalone desktop application in Python designed to streamline batch image format conversions through an intuitive, step-by-step interface.",
        images: ["/projects/ALL in one image converter.png"],
        stack: ["Python", "Tkinter (GUI)", "Pillow / PIL (Image Processing)", "PyInstaller (Executable Packaging)", "Windows Batch Scripting"],
        github: "https://github.com/RIR-Is-Everywhere/All_In_One_Image_Converter",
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
            "Healthcare Assistant is a Python-based health assessment application that calculates BMI, evaluates health metrics, and provides personalized health tips based on user inputs and activity levels.",
        images: ["/projects/health-care-assistant-py.png"],
        stack: ["Python", "Tkinter", "Pandas", "NumPy", "Health Metrics Analysis", "NLP", "Flask"],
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
    const [zoomScale, setZoomScale] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const dragRef = useRef(null);
    const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
    const featuredProjects = projects.slice(0, 3);
    const activeGallery = activeProject?.images || [];
    const galleryLength = activeGallery.length;

    const zoomIn = () => {
        setZoomScale((prev) => Math.min(prev + 0.5, 4));
    };

    const zoomOut = () => {
        setZoomScale((prev) => Math.max(prev - 0.5, 1));
    };

    const resetZoom = () => {
        setZoomScale(1);
    };

    const showPrevImage = () => {
        if (galleryLength < 2) return;
        setActiveImageIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
        resetZoom();
    };

    const showNextImage = () => {
        if (galleryLength < 2) return;
        setActiveImageIndex((prev) => (prev + 1) % galleryLength);
        resetZoom(); // Reset zoom when switching images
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

        {/* Welcome Marquee Strip - RIRs Domain (slides right -> left) */}
        <div
            className="relative overflow-hidden border-y border-white/5 bg-black/40 backdrop-blur-md"
            aria-label="Welcome to RIRs Domain"
            style={{
                background: 'linear-gradient(90deg, #030507 0%, #0d1319 50%, #030507 100%)'
            }}
        >
            {/* Subtle animated gradient overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(0, 242, 255, 0.05) 25%, rgba(255, 0, 234, 0.05) 50%, rgba(0, 242, 255, 0.05) 75%, transparent 100%)',
                    animation: 'marquee-shimmer 8s ease-in-out infinite'
                }}
            />
            <div className="relative">
                <div className="marquee-track py-5 px-4">
                    {/* Duplicate set for seamless loop */}
                    {[0, 1].map((setIndex) => (
                        <div key={setIndex} className="flex items-center flex-shrink-0" aria-hidden={setIndex === 1}>
                            {Array.from({ length: 4 }).map((_, i) => (
                                <span
                                    key={i}
                                    className="flex items-center gap-4 px-8 py-2 text-base sm:text-lg md:text-2xl font-bold whitespace-nowrap font-serif tracking-tighter"
                                    style={{
                                        textShadow: '0 0 15px rgba(0, 242, 255, 0.3), 0 0 30px rgba(255, 0, 234, 0.2)',
                                    }}
                                >
                                    {/* Leading decorative element */}
                                    <span
                                        className="flex items-center gap-1.5"
                                        style={{
                                            color: '#fbff00',
                                            animation: 'pulse-glow 2s ease-in-out infinite',
                                            animationDelay: `${i * 0.3}s`
                                        }}
                                    >
                                        <span className="w-2 h-2 rounded-full bg-[#fbff00]"
                                              style={{boxShadow: '0 0 10px #fbff00, 0 0 20px #fbff00'}} />
                                        <span className="text-sm md:text-lg" style={{fontFamily: 'Orbitron, sans-serif'}}>⚡</span>
                                    </span>

                                    {/* Main text with themed gradient */}
                                    <span
                                        className="relative uppercase italic"
                                        style={{
                                            background: 'linear-gradient(to right, #00f2ff 0%, #00f2ff 45%, #ff00ea 55%, #ff00ea 100%)',
                                            backgroundClip: 'text',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundSize: '200% 100%',
                                            animation: 'text-gradient-shift 6s linear infinite',
                                        }}
                                    >
                                        Welcome to RIRs Domain
                                    </span>

                                    {/* Trailing decorative element */}
                                    <span
                                        className="flex items-center gap-1.5"
                                        style={{
                                            color: '#ff00ea',
                                            animation: 'pulse-glow 2s ease-in-out infinite',
                                            animationDelay: `${i * 0.3 + 0.5}s`
                                        }}
                                    >
                                        <span className="text-sm md:text-lg" style={{fontFamily: 'Orbitron, sans-serif'}}>★</span>
                                        <span className="w-2 h-2 rounded-full bg-[#ff00ea]"
                                              style={{boxShadow: '0 0 10px #ff00ea, 0 0 20px #ff00ea'}} />
                                    </span>

                                    {/* Separator between repetitions */}
                                    <span className="mx-4 text-white/20 font-serif" style={{fontSize: '1.2em'}}>//</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute inset-0 marquee-fade-edge pointer-events-none" />

            {/* Bottom accent line - Triple color gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-[1px] pointer-events-none opacity-50"
                 style={{
                     background: 'linear-gradient(90deg, transparent 0%, #00f2ff 25%, #ff00ea 50%, #fbff00 75%, transparent 100%)',
                     backgroundSize: '200% 100%',
                     animation: 'accent-slide 4s linear infinite'
                 }}
            />
        </div>

        
        {activeProject && (
            <div
                className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-sm flex items-center justify-center p-2"
                onClick={() => setActiveProject(null)}
                role="dialog"
                aria-modal="true"
                aria-label={activeProject.title}
            >
                <div
                    className="relative glass-strong rounded-2xl overflow-hidden max-w-7xl max-h-[95vh] w-full h-[90vh] flex flex-col"
                    onClick={(event) => event.stopPropagation()}
                >
                    <button
                        type="button"
                        className="absolute top-2 right-2 z-10 p-2 rounded-full glass hover-float"
                        onClick={() => setActiveProject(null)}
                        aria-label="Close image popout"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <div
                        className="relative flex-1 bg-black/30 flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing select-none"
                        onWheel={(e) => {
                            e.preventDefault();
                            const delta = -Math.sign(e.deltaY);
                            setZoomScale((prev) => Math.min(Math.max(prev + delta * 0.1, 1), 4));
                        }}
                        onMouseDown={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                            dragRef.current = { startX: e.clientX, startY: e.clientY, originX: panOffset.x, originY: panOffset.y };
                        }}
                        onMouseUp={() => setIsDragging(false)}
                        onMouseLeave={() => setIsDragging(false)}
                        onMouseMove={(e) => {
                            if (!isDragging) return;
                            setPanOffset({
                                x: dragRef.current.originX + (e.clientX - dragRef.current.startX),
                                y: dragRef.current.originY + (e.clientY - dragRef.current.startY),
                            });
                        }}
                    >
                        <img
                            src={activeGallery[activeImageIndex]}
                            alt={activeProject.title}
                            className={`w-full h-full object-contain p-2 ${isDragging ? '' : 'transition-transform'}`}
                            style={{ transform: `scale(${zoomScale}) translate(${panOffset.x}px, ${panOffset.y}px)`, transformOrigin: 'center' }}
                        />
                    </div>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                zoomOut();
                            }}
                            className="p-2 rounded-full glass hover-float"
                            aria-label="Zoom out"
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                resetZoom();
                            }}
                            className="px-3 py-1 text-xs rounded-full glass hover-float"
                            aria-label="Reset zoom"
                        >
                            Reset
                        </button>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                zoomIn();
                            }}
                            className="p-2 rounded-full glass hover-float"
                            aria-label="Zoom in"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                    {activeGallery.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={showPrevImage}
                                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full glass hover-float"
                                aria-label={`Show previous image of ${activeProject.title}`}
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                type="button"
                                onClick={showNextImage}
                                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full glass hover-float"
                                aria-label={`Show next image of ${activeProject.title}`}
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </>
                    )}
                    {activeGallery.length > 1 ? (
                        <div className="p-2 border-t border-border/60 bg-background/40 backdrop-blur-sm">
                            <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 no-scrollbar">
                                {activeGallery.map((image, index) => (
                                    <button
                                        type="button"
                                        key={image + index}
                                        onClick={() => setActiveImageIndex(index)}
                                        className={`rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                                            activeImageIndex === index
                                                ? "border-primary"
                                                : "border-border hover:border-primary/60"
                                        }`}
                                        aria-label={`Show image ${index + 1} of ${activeProject.title}`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${activeProject.title} preview ${index + 1}`}
                                            className="w-24 h-16 object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="p-4 border-t border-border/60 bg-background/40 backdrop-blur-sm">
                            <p className="text-sm text-muted-foreground">
                                More project images coming soon. Add them in <code>images: []</code>.
                            </p>
                        </div>
                    )}
                    <div className="p-4 border-t border-border/60 bg-background/40 backdrop-blur-sm">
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
    const [zoomScale, setZoomScale] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    const dragRef = useRef(null);
    const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
    const activeGallery = activeProject?.images || [];
    const galleryLength = activeGallery.length;

    const zoomIn = () => {
        setZoomScale((prev) => Math.min(prev + 0.5, 4));
    };

    const zoomOut = () => {
        setZoomScale((prev) => Math.max(prev - 0.5, 1));
    };

    const resetZoom = () => {
        setZoomScale(1);
    };

    const showPrevImage = () => {
        if (galleryLength < 2) return;
        setActiveImageIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
        resetZoom();
    };

    const showNextImage = () => {
        if (galleryLength < 2) return;
        setActiveImageIndex((prev) => (prev + 1) % galleryLength);
        resetZoom(); // Reset zoom when switching images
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
                    className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-sm flex items-center justify-center p-2"
                    onClick={() => setActiveProject(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeProject.title}
                >
                    <div
                        className="relative glass-strong rounded-2xl overflow-hidden max-w-7xl max-h-[95vh] w-full h-[90vh] flex flex-col"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="absolute top-2 right-2 z-10 p-2 rounded-full glass hover-float"
                            onClick={() => setActiveProject(null)}
                            aria-label="Close image popout"
                        >
                            <X className="w-6 h-6" />
                        </button>
                        <div
                            className="relative flex-1 bg-black/30 flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing select-none"
                            onWheel={(e) => {
                                e.preventDefault();
                                const delta = -Math.sign(e.deltaY);
                                setZoomScale((prev) => Math.min(Math.max(prev + delta * 0.1, 1), 4));
                            }}
                            onMouseDown={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                                dragRef.current = { startX: e.clientX, startY: e.clientY, originX: panOffset.x, originY: panOffset.y };
                            }}
                            onMouseUp={() => setIsDragging(false)}
                            onMouseLeave={() => setIsDragging(false)}
                            onMouseMove={(e) => {
                                if (!isDragging) return;
                                setPanOffset({
                                    x: dragRef.current.originX + (e.clientX - dragRef.current.startX),
                                    y: dragRef.current.originY + (e.clientY - dragRef.current.startY),
                                });
                            }}
                        >
                            <img
                                src={activeGallery[activeImageIndex]}
                                alt={activeProject.title}
                                className={`w-full h-full object-contain p-2 ${isDragging ? '' : 'transition-transform'}`}
                                style={{ transform: `scale(${zoomScale}) translate(${panOffset.x}px, ${panOffset.y}px)`, transformOrigin: 'center' }}
                            />
                        </div>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    zoomOut();
                                }}
                                className="p-2 rounded-full glass hover-float"
                                aria-label="Zoom out"
                            >
                                <Minus className="w-4 h-4" />
                            </button>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    resetZoom();
                                }}
                                className="px-3 py-1 text-xs rounded-full glass hover-float"
                                aria-label="Reset zoom"
                                title={`${zoomScale}x`}
                            >
                                Reset
                            </button>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    zoomIn();
                                }}
                                className="p-2 rounded-full glass hover-float"
                                aria-label="Zoom in"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                        {activeGallery.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={showPrevImage}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full glass hover-float"
                                    aria-label={`Show previous image of ${activeProject.title}`}
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    type="button"
                                    onClick={showNextImage}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full glass hover-float"
                                    aria-label={`Show next image of ${activeProject.title}`}
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </>
                        )}
                        {activeGallery.length > 1 ? (
                            <div className="p-2 border-t border-border/60 bg-background/40 backdrop-blur-sm">
                                <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 no-scrollbar">
                                    {activeGallery.map((image, index) => (
                                        <button
                                            type="button"
                                            key={image + index}
                                            onClick={() => setActiveImageIndex(index)}
                                            className={`rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                                                activeImageIndex === index
                                                    ? "border-primary"
                                                    : "border-border hover:border-primary/60"
                                            }`}
                                            aria-label={`Show image ${index + 1} of ${activeProject.title}`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${activeProject.title} preview ${index + 1}`}
                                                className="w-24 h-16 object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="p-4 border-t border-border/60 bg-background/40 backdrop-blur-sm">
                                <p className="text-sm text-muted-foreground">
                                    More project images coming soon. Add them in <code>images: []</code>.
                                </p>
                            </div>
                        )}
                        <div className="p-4 border-t border-border/60 bg-background/40 backdrop-blur-sm">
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
