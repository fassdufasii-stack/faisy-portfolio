import React from 'react';

interface PixelContainerProps {
    children: React.ReactNode;
    variant?: 'default' | 'primary';
    className?: string;
    title?: string;
}

export const PixelContainer: React.FC<PixelContainerProps> = ({
    children,
    variant = 'default',
    className = '',
    title
}) => {
    const borderClass = variant === 'primary' ? 'border-primary/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'border-white/5 shadow-2xl';

    return (
        <div className={`relative p-4 sm:p-6 md:p-8 bg-black/40 backdrop-blur-xl border rounded-[30px] group/pc transition-all duration-700 hover:border-primary/40 ${borderClass} ${className}`}>
            {/* Technical Corner Brackets */}
            <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-white/10 group-hover/pc:border-primary/30 transition-colors"></div>
            <div className="absolute top-6 right-6 w-6 h-6 border-t border-r border-white/10 group-hover/pc:border-primary/30 transition-colors"></div>
            <div className="absolute bottom-6 left-6 w-6 h-6 border-b border-l border-white/10 group-hover/pc:border-primary/30 transition-colors"></div>
            <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-white/10 group-hover/pc:border-primary/30 transition-colors"></div>

            {/* Micro-text accents */}
            <div className="absolute top-3 right-8 text-[6px] font-pixel text-white/5 tracking-[0.3em] uppercase group-hover/pc:text-primary/20 transition-colors">
                Module_v3.0.4 // {title || 'Container'}
            </div>

            {title && (
                <div className="absolute -top-4 left-8 px-4 py-1.5 bg-black border border-white/10 text-[8px] font-pixel uppercase tracking-[0.2em] z-10 text-white/60 group-hover/pc:border-primary/40 group-hover/pc:text-primary transition-all">
                    <span className="text-primary mr-2 opacity-40">&gt;</span>
                    {title}
                </div>
            )}

            <div className="relative z-0 h-full">
                {children}
            </div>
        </div>
    );
};
