import { useEffect, useMemo, useState } from "react";
import { Download, ExternalLink, FileText, Keyboard, Lightbulb, RotateCcw } from "lucide-react";
import { Button } from "@/components/Button";
import { Footer } from "@/layout/Footer";
import { HomeButton } from "@/layout/HomeButton";

const helpResources = [
  {
    title: "VS Code shortcuts",
    description: "Use this shortcut to boost your productivity in VS Code.",
    tag: "Vs Code",
    image: "/help-coder/helper-guide.png",
    images: [
      "/help-coder/helper-guide.png",
      "/help-coder/vs-code-shortcuts.png",
      "/help-coder/help-guide-2.png",
    ],
  },

];

const educationalDocs = [
  // Example:
  // {
  //   title: "JavaScript Notes",
  //   description: "Core JS concepts and interview-ready examples.",
  //   fileUrl: "/docs/javascript-notes.pdf",
  //   downloadName: "javascript-notes.pdf",
  // },
];

export const HelpForCoder = () => {
  const typingPrompt =
    "Practice every day with focus and rhythm. Type cleanly, avoid mistakes, and build strong coding speed over time.";
  const [typedText, setTypedText] = useState("");
  const [startedAt, setStartedAt] = useState(null);
  const [finishedAt, setFinishedAt] = useState(null);
  const [activeResource, setActiveResource] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const correctChars = useMemo(() => {
    let total = 0;
    for (let i = 0; i < typedText.length; i += 1) {
      if (typedText[i] === typingPrompt[i]) total += 1;
    }
    return total;
  }, [typedText, typingPrompt]);

  const elapsedMinutes = useMemo(() => {
    if (!startedAt || !finishedAt) return 0;
    return Math.max((finishedAt - startedAt) / 60000, 1 / 60000);
  }, [startedAt, finishedAt]);

  const wpm = elapsedMinutes > 0 ? Math.round((correctChars / 5) / elapsedMinutes) : 0;
  const accuracy = typedText.length
    ? Math.round((correctChars / typedText.length) * 100)
    : 100;
  const isComplete = typedText.length >= typingPrompt.length;

  const handleTyping = (event) => {
    const nextText = event.target.value.slice(0, typingPrompt.length);
    if (!startedAt && nextText.length > 0) setStartedAt(Date.now());
    if (nextText.length === typingPrompt.length && !finishedAt) {
      setFinishedAt(Date.now());
    }
    if (nextText.length < typingPrompt.length && finishedAt) {
      setFinishedAt(null);
    }
    setTypedText(nextText);
  };

  const handleResetTyping = () => {
    setTypedText("");
    setStartedAt(null);
    setFinishedAt(null);
  };

  const handleOpenGallery = (resource) => {
    setActiveResource(resource);
    setActiveIndex(0);
  };

  const handleCloseGallery = () => {
    setActiveResource(null);
    setActiveIndex(0);
  };

  const handleNextImage = () => {
    if (!activeResource?.images?.length) return;
    setActiveIndex((prev) => (prev + 1) % activeResource.images.length);
  };

  const handlePrevImage = () => {
    if (!activeResource?.images?.length) return;
    setActiveIndex((prev) =>
      (prev - 1 + activeResource.images.length) % activeResource.images.length
    );
  };

  useEffect(() => {
    if (!activeResource) return;
    const handleKey = (event) => {
      if (event.key === "Escape") handleCloseGallery();
      if (event.key === "ArrowRight") handleNextImage();
      if (event.key === "ArrowLeft") handlePrevImage();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeResource, handleNextImage, handlePrevImage]);

  const activeGallery = activeResource?.images?.length
    ? activeResource.images
    : activeResource
      ? [activeResource.image]
      : [];

  return (
    <section id="help-for-coder" className="py-16 md:py-20 bg-secondary/30 section-frame">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-6">
          <span className="p-2 rounded-full glass">
            <Lightbulb className="w-5 h-5 text-primary" />
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Help For Coder</h2>
        </div>

        <div className="glass rounded-2xl p-5 sm:p-6 mb-6 space-y-4">
          <label
            htmlFor="coder-code-note"
            className="text-sm text-muted-foreground inline-flex items-center gap-2"
          >
            <Keyboard className="w-4 h-4 text-primary" />
            Typing Practice
          </label>

          <div className="rounded-xl border border-border bg-surface p-4 text-sm font-mono leading-7">
            {typingPrompt.split("").map((char, index) => {
              let colorClass = "text-muted-foreground/70";
              if (index < typedText.length) {
                colorClass =
                  typedText[index] === char ? "text-foreground" : "text-red-400";
              }
              return (
                <span key={`${char}-${index}`} className={colorClass}>
                  {char}
                </span>
              );
            })}
          </div>

          <textarea
            id="coder-code-note"
            rows="4"
            value={typedText}
            onChange={handleTyping}
            placeholder="Start typing the text above..."
            className="w-full rounded-xl bg-surface border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none font-mono"
          />

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-muted-foreground">
              WPM: <span className="text-foreground font-semibold">{wpm}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-muted-foreground">
              Accuracy:{" "}
              <span className="text-foreground font-semibold">{accuracy}%</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-muted-foreground">
              Progress:{" "}
              <span className="text-foreground font-semibold">
                {typedText.length}/{typingPrompt.length}
              </span>
            </span>
            <Button size="sm" onClick={handleResetTyping}>
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
            {isComplete && (
              <span className="text-primary font-semibold">
                Completed. Great speed.
              </span>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-5 md:gap-6">
          {helpResources.map((resource) => (
            <article
              key={resource.title}
              className="glass rounded-2xl overflow-hidden group glow-float-card"
            >
              <button
                type="button"
                className="w-full text-left overflow-hidden"
                onClick={() => handleOpenGallery(resource)}
                aria-label={`Open ${resource.title} gallery`}
              >
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-52 sm:h-64 md:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <div className="p-5 sm:p-6 space-y-3">
                <p className="text-xs text-primary uppercase tracking-[0.15em]">
                  {resource.tag}
                </p>
                <h3 className="text-xl font-semibold">{resource.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {resource.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="glass rounded-2xl p-5 sm:p-6 mt-6 space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <h3 className="text-xl md:text-2xl font-semibold">Educational Docs</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Upload PDF files into <code>public/docs</code> and update the docs list to let people view and download them.
          </p>

          {educationalDocs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-surface/60 p-4 text-sm text-muted-foreground">
              No documents added yet. Put your PDF files in <code>public/docs</code> and
              add them to <code>educationalDocs</code> in this file.
            </div>
          ) : (
            <div className="grid gap-4">
              {educationalDocs.map((doc) => (
                <article
                  key={doc.title}
                  className="rounded-xl border border-border bg-surface p-4"
                >
                  <h4 className="font-semibold">{doc.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{doc.description}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View PDF
                    </a>
                    <a
                      href={doc.fileUrl}
                      download={doc.downloadName}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {activeResource && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeResource.title} gallery`}
          onClick={handleCloseGallery}
        >
          <div
            className="w-full max-w-4xl bg-surface rounded-2xl border border-border shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-border">
              <div>
                <p className="text-xs text-primary uppercase tracking-[0.15em]">
                  {activeResource.tag}
                </p>
                <h3 className="text-lg sm:text-xl font-semibold">{activeResource.title}</h3>
              </div>
              <Button size="sm" onClick={handleCloseGallery}>
                Close
              </Button>
            </div>

            <div className="relative bg-black/90">
              <img
                src={activeGallery[activeIndex]}
                alt={`${activeResource.title} preview ${activeIndex + 1}`}
                className="w-full max-h-[70vh] object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-xs text-white/80">
                <span>
                  {activeIndex + 1} / {activeGallery.length}
                </span>
                <div className="flex items-center gap-2">
                  <Button size="sm" onClick={handlePrevImage}>
                    Prev
                  </Button>
                  <Button size="sm" onClick={handleNextImage}>
                    Next
                  </Button>
                </div>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-4 grid grid-cols-4 sm:grid-cols-6 gap-2 bg-surface">
              {activeGallery.map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  onClick={() => setActiveIndex(index)}
                  className={`overflow-hidden rounded-lg border ${
                    index === activeIndex ? "border-primary" : "border-border"
                  }`}
                  aria-label={`Select image ${index + 1}`}
                >
                  <img
                    src={image}
                    alt={`${activeResource.title} thumbnail ${index + 1}`}
                    className="h-16 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const HelpForCoderPage = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HomeButton />
      <HelpForCoder />
      <Footer />
    </main>
  );
};
