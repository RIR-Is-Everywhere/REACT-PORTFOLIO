import { useEffect, useState } from "react";
import { Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/Button";
import { Footer } from "@/layout/Footer";
import { HomeButton } from "@/layout/HomeButton";

const certificates = [
    {
        name: "Software Testing & Quality Assurance (Industrial Internship)",
        title: "QA Harbor Limited",
        year: "2026",
        image: "/load-images/QAH certificate.png",
    },
    {
        name: "Machine Learning Specialization",
        title: "Coursera - Stanford Online",
        year: "2025",
        image: "/load-images/machine-learning-using-python.png",
    },
    {
        name: "Full-Stack Web Development",
        title: "freeCodeCamp",
        year: "2024",
        image: "/load-images/full-stack-devloper-course.png",
    },
     {
        name: " ML Thesis Final Defense",
        title: "Experiences Final Defense",
        year: "2025 - 2026",
        images: ["/load-images/Thesis img 1.jpeg", "/load-images/Thesis Image 2.jpeg", "/load-images/Thesis img 2.png" ],
    },
    {
        name: "Green University of Bangladesh",
        title: "Experiences Random Pictures",
        year: "2022 - 2026",
        images: ["/load-images/gub-img-1.jpg", "/load-images/gub-img-2.jpg", "/load-images/gub-img-6.jpg"],
    },
     
    {
        name: "More Certificates Coming Soon",
        title: "AWS Training",
        year: "2023",
    },
];

export const Certificates = () => {
    const [activeCertificate, setActiveCertificate] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const activeGallery = activeCertificate?.images || (activeCertificate?.image ? [activeCertificate.image] : []);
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
                setActiveCertificate(null);
            }
            if (event.key === "ArrowLeft" && galleryLength > 1) {
                setActiveImageIndex((prev) => (prev - 1 + galleryLength) % galleryLength);
            }
            if (event.key === "ArrowRight" && galleryLength > 1) {
                setActiveImageIndex((prev) => (prev + 1) % galleryLength);
            }
        };

        if (activeCertificate) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleEscape);
        }

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleEscape);
        };
    }, [activeCertificate, galleryLength]);

    return (
        <>
            <section id="certificates" className="py-16 sm:py-20 md:py-24 bg-secondary/40 section-frame">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="flex items-center gap-3 mb-10">
                        <span className="p-2 rounded-full glass">
                            <Award className="w-5 h-5 text-primary" />
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Certificates</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                        {certificates.map((certificate) => (
                            <article key={certificate.name} className="glass rounded-2xl overflow-hidden group glow-float-card">
                                {certificate.images?.length ? (
                                    <div className="grid grid-cols-3 gap-1 p-1">
                                        {certificate.images.map((image, index) => (
                                            <button
                                                type="button"
                                                key={image}
                                                className="overflow-hidden rounded-lg cursor-zoom-in"
                                                onClick={() => {
                                                    setActiveCertificate(certificate);
                                                    setActiveImageIndex(index);
                                                }}
                                                aria-label={`Open ${certificate.name} image ${index + 1}`}
                                            >
                                                <img
                                                    src={image}
                                                    alt={`${certificate.name} ${index + 1}`}
                                                    className="w-full h-28 sm:h-44 md:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                            </button>
                                        ))}
                                    </div>
                                ) : certificate.image ? (
                                    <button
                                        type="button"
                                        className="w-full overflow-hidden cursor-zoom-in"
                                        onClick={() => {
                                            setActiveCertificate(certificate);
                                            setActiveImageIndex(0);
                                        }}
                                        aria-label={`Open ${certificate.name} image`}
                                    >
                                        <img
                                            src={certificate.image}
                                            alt={certificate.name}
                                            className="w-full h-52 sm:h-60 md:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </button>
                                ) : (
                                    <div className="h-60 md:h-72 bg-surface border-b border-border flex items-center justify-center px-4 text-center">
                                        <p className="text-sm text-muted-foreground">Certificate preview coming soon.</p>
                                    </div>
                                )}
                                <div className="p-5 sm:p-6 space-y-3">
                                    <div className="text-xs text-muted-foreground">{certificate.year}</div>
                                    <div>
                                        <div className="font-semibold">{certificate.name}</div>
                                        <div className="text-xs text-muted-foreground">{certificate.title}</div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            {activeCertificate && (
                <div
                    className="fixed inset-0 z-[100] bg-background/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
                    onClick={() => setActiveCertificate(null)}
                >
                    <div
                        className="relative glass-strong rounded-2xl overflow-hidden max-w-5xl w-full"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="absolute top-3 right-3 z-10 p-2 rounded-full glass hover-float"
                            onClick={() => setActiveCertificate(null)}
                            aria-label="Close certificate popout"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <img
                            src={activeGallery[activeImageIndex]}
                            alt={`${activeCertificate.name} ${activeImageIndex + 1}`}
                            className="w-full max-h-[80vh] object-contain bg-black/20"
                        />
                        {activeGallery.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={showPrevImage}
                                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-10 p-1.5 sm:p-2 rounded-full glass hover-float"
                                    aria-label={`Show previous image of ${activeCertificate.name}`}
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={showNextImage}
                                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-10 p-1.5 sm:p-2 rounded-full glass hover-float"
                                    aria-label={`Show next image of ${activeCertificate.name}`}
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export const CertificatesPage = () => {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <HomeButton />
            <Certificates />
            <Footer />
        </main>
    );
};
