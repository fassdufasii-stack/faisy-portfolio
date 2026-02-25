import React, { useState, useEffect } from 'react';

export const GlitchText: React.FC<{ text: string }> = ({ text }) => {
    const [displayText, setDisplayText] = useState(text);
    const chars = '!<>-_\\/[]{}—=+*^?#________';

    useEffect(() => {
        let iteration = 0;
        let interval: any = null;

        const startGlitch = () => {
            clearInterval(interval);
            iteration = 0;
            interval = setInterval(() => {
                setDisplayText(
                    text
                        .split('')
                        .map((char, index) => {
                            if (index < iteration) {
                                return text[index];
                            }
                            return chars[Math.floor(Math.random() * chars.length)];
                        })
                        .join('')
                );

                if (iteration >= text.length) {
                    clearInterval(interval);
                }

                iteration += 1 / 3;
            }, 30);
        };

        startGlitch();
        const triggerInterval = setInterval(startGlitch, 5000);

        return () => {
            clearInterval(interval);
            clearInterval(triggerInterval);
        };
    }, [text]);

    return <span className="font-pixel">{displayText}</span>;
};
