import React, { useEffect, useState } from 'react';

export const FloatingUI = () => {
    const [rotation, setRotation] = useState(0);
    const [clickEffect, setClickEffect] = useState({ x: 0, y: 0, show: false });

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY;
            setRotation(scrollPos * 0.15); // Adjust speed of rotation here
        };

        const handleClick = (e) => {
            setClickEffect({ x: e.clientX, y: e.clientY, show: true });

            // Auto-hide effect after animation
            setTimeout(() => {
                setClickEffect(prev => ({ ...prev, show: false }));
            }, 2000);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('click', handleClick);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('click', handleClick);
        };
    }, []);

    const circleText = "WELCOME TO RIRs DOMAIN • CODE_RIR • ";

    return (
        <>
            {/* Rotating Circular Text - Bottom Right */}
            <div
                className="fixed bottom-6 right-6 z-40 pointer-events-none hidden sm:flex items-center justify-center w-24 h-24 md:w-32 md:h-32"
                style={{ transform: `rotate(${rotation}deg)` }}
            >
                <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                        <defs>
                            <path
                                id="circlePath"
                                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                            />
                        </defs>
                        <text fill="currentColor" className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 fill-white/40">
                            <textPath xlinkHref="#circlePath">
                                {circleText.repeat(2)}
                            </textPath>
                        </text>
                    </svg>
                </div>

                {/* Center Icon */}
                <div className="relative w-10 h-10 md:w-12 md:h-12 bg-black/60 rounded-full border border-primary/30 flex items-center justify-center backdrop-blur-sm shadow-[0_0_15px_rgba(0,242,255,0.2)]">
                    <span className="text-primary text-xl md:text-2xl animate-pulse">⚡</span>
                </div>
            </div>

            {/* Click Effect - "Welcome to RIRs Domain" */}
            {clickEffect.show && (
                <div
                    className="fixed pointer-events-none z-[100] animate-float-up"
                    style={{
                        left: clickEffect.x,
                        top: clickEffect.y,
                        transform: 'translate(-50%, -100%)'
                    }}
                >
                    <div className="px-4 py-2 rounded-full glass-strong border-primary/50 text-xs md:text-sm font-bold uppercase italic tracking-widest whitespace-nowrap overflow-hidden">
                        <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] via-[#ff00ea] to-[#fbff00]">
                            Welcome to RIRs Domain
                        </span>
                        {/* Glow behind text */}
                        <div className="absolute inset-0 bg-primary/20 blur-xl -z-10 animate-pulse" />
                    </div>
                </div>
            )}
        </>
    );
};
