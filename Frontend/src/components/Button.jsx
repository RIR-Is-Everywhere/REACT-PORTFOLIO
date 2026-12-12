export const Button = ({className = "", size = "default", children, ...props}) => {
    // Reusable button: edit baseclasses for global button color/shape.
    const baseclasses = "relative overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 hover-float ";

        // Edit paddings/font sizes for each button size.
        const sizeClasses = {
            sm : "px-3 py-1 text-sm",
            default : "px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base",
            lg : "px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg",

        };
    const classes = `${baseclasses}${sizeClasses[size]} ${className}`;
    return(
        <button className={classes} {...props}>
            <span className="relative flex items-center justify-center gap-2">
                {children}
            </span>
        </button>
    );
};
