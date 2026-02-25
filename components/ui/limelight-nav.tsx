import React, { useState, useRef, useLayoutEffect, cloneElement } from 'react';
import { Magnetic } from './magnetic';

// --- Internal Types and Defaults ---

const DefaultHomeIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>;
const DefaultCompassIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" /></svg>;
const DefaultBellIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>;

export type NavItem = {
    id: string | number;
    icon: React.ReactElement;
    label?: string;
    onClick?: () => void;
};

const defaultNavItems: NavItem[] = [
    { id: 'default-home', icon: <DefaultHomeIcon />, label: 'Home' },
    { id: 'default-explore', icon: <DefaultCompassIcon />, label: 'Explore' },
    { id: 'default-notifications', icon: <DefaultBellIcon />, label: 'Notifications' },
];

type LimelightNavProps = {
    items?: NavItem[];
    activeIndex?: number;
    defaultActiveIndex?: number;
    onTabChange?: (index: number) => void;
    className?: string;
    limelightClassName?: string;
    iconContainerClassName?: string;
    iconClassName?: string;
    orientation?: 'horizontal' | 'vertical';
};

/**
 * An adaptive navigation bar with a "limelight" effect.
 */
export const LimelightNav = ({
    items = defaultNavItems,
    activeIndex: controlledActiveIndex,
    defaultActiveIndex = 0,
    onTabChange,
    className,
    limelightClassName,
    iconContainerClassName,
    iconClassName,
    orientation = 'vertical',
}: LimelightNavProps) => {
    const [internalActiveIndex, setInternalActiveIndex] = useState(defaultActiveIndex);
    const activeIndex = controlledActiveIndex !== undefined ? controlledActiveIndex : internalActiveIndex;

    const [isReady, setIsReady] = useState(false);
    const navItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const limelightRef = useRef<HTMLDivElement | null>(null);

    useLayoutEffect(() => {
        if (items.length === 0) return;

        const limelight = limelightRef.current;
        const activeItem = navItemRefs.current[activeIndex];

        if (limelight && activeItem) {
            if (orientation === 'vertical') {
                const newTop = activeItem.offsetTop + activeItem.offsetHeight / 2 - limelight.offsetHeight / 2;
                limelight.style.top = `${newTop}px`;
                limelight.style.left = '0px';
            } else {
                const newLeft = activeItem.offsetLeft + activeItem.offsetWidth / 2 - limelight.offsetWidth / 2;
                limelight.style.left = `${newLeft}px`;
                limelight.style.top = '0px';
            }

            if (!isReady) {
                setTimeout(() => setIsReady(true), 50);
            }
        }
    }, [activeIndex, isReady, items, orientation]);

    if (items.length === 0) {
        return null;
    }

    const handleItemClick = (index: number, itemOnClick?: () => void) => {
        if (controlledActiveIndex === undefined) {
            setInternalActiveIndex(index);
        }
        onTabChange?.(index);
        itemOnClick?.();
    };

    const isVertical = orientation === 'vertical';

    return (
        <nav className={`relative flex ${isVertical ? 'flex-col border-r-4 border-[var(--text-color)]' : 'items-center h-20 border-4 border-[var(--text-color)]'} bg-[var(--bg-color)] text-[var(--text-color)] px-2 ${className}`}>
            {items.map(({ id, icon, label, onClick }, index) => (
                <Magnetic strength={0.2} key={id}>
                    <button
                        ref={el => (navItemRefs.current[index] = el)}
                        className={`relative z-20 flex cursor-pointer items-center justify-center p-5 outline-none bg-transparent border-none ${isVertical ? 'w-full' : 'h-full'} ${iconContainerClassName}`}
                        onClick={() => handleItemClick(index, onClick)}
                        aria-label={label}
                    >
                        {cloneElement(icon, {
                            className: `w-6 h-6 transition-opacity duration-100 ease-in-out ${activeIndex === index ? 'opacity-100' : 'opacity-40'
                                } ${icon.props.className || ''} ${iconClassName || ''}`,
                        })}
                    </button>
                </Magnetic>
            ))}

            <div
                ref={limelightRef}
                className={`absolute z-10 ${isVertical ? 'left-0 w-2 h-16' : 'top-0 w-16 h-2'} bg-[var(--primary-color)] ${isReady ? 'transition-all duration-300 ease-out' : ''
                    } ${limelightClassName}`}
                style={isVertical ? {
                    top: '-999px',
                    boxShadow: '4px 0 0 0 var(--bg-color), 8px 0 0 0 var(--primary-color)'
                } : {
                    left: '-999px',
                    boxShadow: '0 4px 0 0 var(--bg-color), 0 8px 0 0 var(--primary-color)'
                }}
            >
                {/* Blocky Beam Effect */}
                <div className={`absolute pointer-events-none bg-[var(--primary-color)]/20 ${isVertical
                    ? 'left-2 top-0 h-full w-24'
                    : 'left-0 top-2 w-full h-24'
                    }`} />
            </div>
        </nav>
    );
};

