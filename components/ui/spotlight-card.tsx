import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

export const SpotlightCard: React.FC<{
    children: React.ReactNode;
    className?: string;
}> = ({ children, className }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const [isHovered, setIsHovered] = useState(false);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <div
            className={cn(
                "relative flex flex-col overflow-hidden rounded-[40px] border border-white/5 bg-black/40 backdrop-blur-2xl p-10 transition-all duration-1000 group/sc",
                className
            )}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Dynamic Spotlight Effect */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[40px] opacity-0 transition duration-500"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              500px circle at ${mouseX}px ${mouseY}px,
              rgba(16, 185, 129, 0.12),
              transparent 80%
            )
          `,
                    opacity: isHovered ? 1 : 0
                }}
            />

            {/* Corner Bracket Accents */}
            <div className="absolute top-8 left-8 w-8 h-8 border-t border-l border-white/5 group-hover/sc:border-primary/20 transition-colors pointer-events-none"></div>
            <div className="absolute bottom-8 right-8 w-8 h-8 border-b border-r border-white/5 group-hover/sc:border-primary/20 transition-colors pointer-events-none"></div>

            <div className="relative z-10">{children}</div>
        </div>
    );
};

// Simple cn utility if not present
function cn(...classes: (string | undefined | boolean)[]) {
    return classes.filter(Boolean).join(' ');
}
