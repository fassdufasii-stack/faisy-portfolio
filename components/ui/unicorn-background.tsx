import React, { useEffect, useRef } from 'react';

declare global {
    interface Window {
        UnicornStudio?: {
            isInitialized: boolean;
            init: () => void;
            destroy?: () => void;
            addElement?: (element: HTMLElement) => void;
        };
    }
}

export const UnicornBackground: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const initialized = useRef(false);

    useEffect(() => {
        if (initialized.current) return;

        const tryInit = () => {
            if (window.UnicornStudio && !initialized.current) {
                initialized.current = true;
                try {
                    window.UnicornStudio.init();
                } catch (e) {
                    // already initialized, ignore
                }
            }
        };

        // Try immediately, then retry a few times in case script hasn't loaded yet
        tryInit();
        const t1 = setTimeout(tryInit, 300);
        const t2 = setTimeout(tryInit, 800);
        const t3 = setTimeout(tryInit, 1500);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
        };
    }, []);

    return (
        <div
            className="fixed inset-0 z-[-3] pointer-events-none overflow-hidden"
            style={{ width: '100vw', height: '100vh' }}
        >
            <div
                ref={containerRef}
                data-us-project="Pf23HQm0K0Fd4SPq6mzG"
                style={{
                    width: '100%',
                    height: '100%',
                    position: 'absolute',
                    inset: 0,
                }}
            />
        </div>
    );
};
