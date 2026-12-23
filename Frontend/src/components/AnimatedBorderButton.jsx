import { Download } from "lucide-react";

export const AnimatedBorderButton = ({
    href = "/cv-robyetul-islam.pdf",
    label = "Download CV",
    download = true,
}) => {
    // Edit defaults above to change resume file path or button text everywhere.
    const Component = href ? "a" : "button";
    const componentProps = href ? { href, download } : { type: "button" };
    return (
                    <Component
                        {...componentProps}
                        className="relative bg-transparent border border-border
                            text-foreground hover:border-primary/50 transition-all
                            duration-1000 focus:outline-none focus-visible:ring-2
                            focus-visible:ring-primary focus-visible:ring-offset-2
                            disabled:opacity-50 disabled:cursor-not-allowed group
                            px-5 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium rounded-full overflow-visible
                            animated-border hover-float">

                        {/* Animated SVG Border */}
                        <svg
                        className="absolute left-0 top-0 w-full h-full pointer-events-none download-cv-svg"
                        viewBox="0 0 200 60"
                        preserveAspectRatio="none"
                        style={{overflow: "visible"}}
                        >
                        <path
                            d="M 30, 1 A 29, 29 0 0 0 1, 30 L 1, 30 A 29, 29 0 0 0 30, 59 L 170, 59 A 29, 29 0 0 0 199, 30 L 199, 30 A 29, 29 0 0 0 170, 1 Z"
                            fill="none"
                            stroke="var(--color-primary)"
                            strokeWidth="2"
                            strokeDasharray= "400 550"
                            strokeDashoffset="0"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="animated-border-path"
                            />
                        </svg>

                        <span className="relative z-10 flex items-center justify-center gap-2">
                            <Download className="w-5 h-5" />
                            {label}
                        </span>
                      </Component>
    );
}
