import React, { useState, useEffect } from 'react';
import { LimelightNav } from '../components/ui/limelight-nav';
import { CustomCursor } from '../components/ui/custom-cursor';
import { SpotlightCard } from '../components/ui/spotlight-card';
import { Magnetic } from '../components/ui/magnetic';
import { GlitchText } from '../components/ui/glitch-text';
import { PixelContainer } from '../components/ui/pixel-container';
import {
    PixelReactIcon,
    PixelTSIcon,
    PixelNextIcon,
    PixelPythonIcon,
    PixelNodeIcon,
    PixelTailwindIcon
} from '../components/ui/pixel-icons';
import { Cpu, Terminal, Globe, Zap, Cpu as LucideCpu, Layout, Database } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SiOpenai, SiPython, SiReact, SiHtml5, SiLinux, SiGithub, SiVercel, SiFramer, SiTypescript, SiNextdotjs, SiNodedotjs, SiTailwindcss, SiFigma, SiDocker } from 'react-icons/si';
import { Home, User, History, BarChart2, Briefcase, Mail, Moon, Sun, ArrowRight, ExternalLink, Bot, Code2, Layers, Rocket, Shield, MessageCircle, Instagram, Download } from 'lucide-react';
import { PixelBackground } from '../components/ui/pixel-background';
import { Particles } from '../components/ui/particles';

// Animated Counter Component moved outside App for consistency
const AnimatedCounter: React.FC<{ value: number, duration?: number }> = ({ value, duration = 2 }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const countRef = React.useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );

        if (countRef.current) observer.observe(countRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const end = value;
        if (start === end) return;

        let totalMiliseconds = duration * 1000;
        let incrementTime = Math.max(totalMiliseconds / end, 10);

        let timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            }
        }, incrementTime);

        return () => clearInterval(timer);
    }, [isVisible, value, duration]);

    return <span ref={countRef}>{count}</span>;
};

const App: React.FC = () => {
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('BOOT_SEQUENCE_INITIALIZED');
    const [clock, setClock] = useState('00:00:00');
    const [typewriterText, setTypewriterText] = useState('');
    const [statsCounted, setStatsCounted] = useState(false);
    const [activeNavIndex, setActiveNavIndex] = useState(0);
    const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
    const [showAchievement, setShowAchievement] = useState<{ title: string, icon: string } | null>(null);

    const achievementsList = [
        { id: 'hero', title: 'System Boot', icon: '🚀' },
        { id: 'about', title: 'Core Identification', icon: '👤' },
        { id: 'journey', title: 'History Log', icon: '📜' },
        { id: 'skills', title: 'Neural Mapping', icon: '🧠' },
        { id: 'teaching', title: 'Logic Sync', icon: '🎓' },
        { id: 'projects', title: 'Archive Access', icon: '📁' },
        { id: 'services', title: 'Service Protocol', icon: '🛠️' },
        { id: 'contact', title: 'Uplink Established', icon: '📡' },
    ];

    // Hooks must be called before early returns
    const { scrollY, scrollYProgress } = useScroll();
    const bgY = useTransform(scrollY, [0, 5000], [0, 500]);
    const bgOpacity = useTransform(scrollY, [0, 1000], [0.4, 0.2]);
    const xpWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
    const [systemLogs, setSystemLogs] = useState<string[]>([]);
    const logs = [
        '[OK] KERNALLOADED',
        '[OK] NEURAL_MESH_ESTABLISHED',
        '[OK] PIXEL_BUFFER_READY',
        '[OK] SYNCING_PROJECT_DATABASE',
        '[OK] ESTABLISHING_SECURE_LINK',
        '[OK] SYSTEM_OPERATIONAL'
    ];

    // Theme effect
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
            root.classList.remove('light');
        } else {
            root.classList.add('light');
            root.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Loading simulation
    useEffect(() => {
        let currentLogIndex = 0;
        const logInterval = setInterval(() => {
            if (currentLogIndex < logs.length) {
                setSystemLogs(prev => [...prev, logs[currentLogIndex]]);
                setStatus(logs[currentLogIndex]);
                currentLogIndex++;
            } else {
                clearInterval(logInterval);
            }
        }, 300);

        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setLoading(false), 800);
                    return 100;
                }
                const next = Math.min(prev + Math.random() * 8, 100);
                return next;
            });
        }, 100);

        return () => {
            clearInterval(logInterval);
            clearInterval(timer);
        };
    }, []);

    // Clock effect
    useEffect(() => {
        const interval = setInterval(() => {
            setClock(new Date().toLocaleTimeString('en-US', { hour12: false }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Typewriter effect
    useEffect(() => {
        const phrases = ['Full Stack Developer', 'AI-Powered Builder', 'React Specialist', 'Problem Solver'];
        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;
        let timeout: ReturnType<typeof setTimeout>;
        const type = () => {
            const current = phrases[phraseIndex];
            if (deleting) {
                setTypewriterText(current.slice(0, charIndex--));
                if (charIndex < 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; timeout = setTimeout(type, 500); return; }
            } else {
                setTypewriterText(current.slice(0, charIndex++));
                if (charIndex > current.length) { deleting = true; timeout = setTimeout(type, 1800); return; }
            }
            timeout = setTimeout(type, deleting ? 50 : 80);
        };
        timeout = setTimeout(type, 1000);
        return () => clearTimeout(timeout);
    }, []);

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const navItems = React.useMemo(() => [
        { id: 'hero', icon: <Home />, label: 'HOME', onClick: () => scrollTo('hero') },
        { id: 'about', icon: <User />, label: 'ABOUT', onClick: () => scrollTo('about') },
        { id: 'journey', icon: <History />, label: 'JOURNEY', onClick: () => scrollTo('journey') },
        { id: 'skills', icon: <BarChart2 />, label: 'SKILLS', onClick: () => scrollTo('skills') },
        { id: 'teaching', icon: <Rocket />, label: 'TEACH', onClick: () => scrollTo('teaching') },
        { id: 'projects', icon: <Briefcase />, label: 'PROJECTS', onClick: () => scrollTo('projects') },
        { id: 'services', icon: <Layout />, label: 'SERVICES', onClick: () => scrollTo('services') },
        { id: 'contact', icon: <Mail />, label: 'CONTACT', onClick: () => scrollTo('contact') },
    ], []);

    // Scroll Spy Effect
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px',
            threshold: 0
        };

        const handleIntersect = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    const index = navItems.findIndex(item => item.id === id);
                    if (index !== -1) {
                        setActiveNavIndex(index);

                        // Unlock Achievement
                        if (!unlockedAchievements.includes(id)) {
                            const achievement = achievementsList.find(a => a.id === id);
                            if (achievement) {
                                setUnlockedAchievements(prev => [...prev, id]);
                                setShowAchievement({ title: achievement.title, icon: achievement.icon });
                                setTimeout(() => setShowAchievement(null), 3000);
                            }
                        }
                    }
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersect, observerOptions);
        const sectionIds = ['hero', 'about', 'journey', 'skills', 'teaching', 'projects', 'services', 'contact'];
        sectionIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [navItems]);

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#10b981', '#8b5cf6', '#ffffff']
        });
        alert('Transmission Received! Establish link complete.');
    };

    if (loading) {
        return (
            <div id="loader" className="fixed inset-0 bg-black z-[9999] flex flex-col justify-center items-center font-mono p-10">
                <div className="max-w-md w-full">
                    <div className="text-primary text-[10px] font-pixel mb-8 animate-pulse tracking-widest">_INITIALIZING_SYSTEM</div>

                    <div className="space-y-2 mb-10 h-32 overflow-hidden opacity-40">
                        {systemLogs.map((log, i) => (
                            <div key={i} className="text-[10px] font-mono text-primary flex gap-4">
                                <span className="opacity-30">[{new Date().toLocaleTimeString()}]</span>
                                <span>{log}</span>
                            </div>
                        ))}
                    </div>

                    <div className="w-full h-8 border-4 border-[var(--text-color)] p-1 bg-black relative">
                        <div className="h-full bg-primary relative overflow-hidden" style={{ width: `${progress}%` }}>
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                        <div className="absolute -top-10 right-0 text-[10px] font-pixel text-white">
                            {progress}%
                        </div>
                    </div>

                    <div className="mt-8 text-[8px] font-pixel text-white/20 uppercase tracking-[0.4em] text-center">
                        Secure_Node: {status}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen bg-transparent text-[var(--text-color)] transition-colors duration-500 selection:bg-[var(--selection-color)] noise relative overflow-hidden`}>
            {/* === BACKGROUND LAYERS (handled in index.html) === */}

            {/* Layer 2: Fallback image or light mode overlay */}
            {
                theme === 'light' && (
                    <div className="fixed inset-0 z-[-2] pointer-events-none">
                        <div className="absolute inset-0 bg-white/60" />
                    </div>
                )
            }

            {/* Layer 3: Dark overlay vignette — dark mode only */}
            {
                theme === 'dark' && (
                    <div className="fixed inset-0 z-[-1] pointer-events-none bg-gradient-to-b from-black/20 via-transparent to-black/60" />
                )
            }

            {/* Layer 4: Pixel star/particle overlay — dark mode only */}
            {
                theme === 'dark' && (
                    <>
                        <div className="opacity-20"><PixelBackground /></div>
                        <Particles />
                    </>
                )
            }

            <CustomCursor />
            <div className="mesh-bg"></div>
            <div className="crt-overlay fixed inset-0 pointer-events-none z-[1000]"></div>
            <div className="scanlines fixed inset-0 pointer-events-none z-[999]"></div>

            {/* Achievement Toast */}
            <AnimatePresence>
                {showAchievement && (
                    <motion.div
                        initial={{ opacity: 0, x: 100, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 100, scale: 0.8 }}
                        className="fixed top-20 right-2 sm:right-8 z-[2000] p-4 sm:p-6 glass-card rounded-2xl border-primary/40 bg-black/60 backdrop-blur-2xl flex items-center gap-4 sm:gap-6 shadow-[0_0_30px_rgba(16,185,129,0.2)] max-w-[calc(100vw-32px)] sm:max-w-none"
                    >
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                            {showAchievement.icon}
                        </div>
                        <div>
                            <div className="text-[10px] font-pixel text-primary tracking-widest uppercase mb-1">Achievement_Unlocked</div>
                            <div className="text-sm font-pixel text-white uppercase">{showAchievement.title}</div>
                        </div>
                        <div className="absolute -inset-1 bg-primary/20 blur-xl -z-10 animate-pulse"></div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Section Indicator Background */}
            <div className="fixed top-1/2 right-12 -translate-y-1/2 opacity-[0.03] text-[15vh] font-pixel rotate-90 select-none pointer-events-none uppercase tracking-[1em] z-0 hidden xl:block">
                {navItems[activeNavIndex]?.id}
            </div>

            {/* Right Side HUD */}
            <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[1001] hidden xl:flex flex-col gap-8">
                <div className="flex flex-col gap-2 items-end">
                    <span className="text-[8px] font-pixel text-white/20 uppercase tracking-widest">Neural_Load</span>
                    <div className="flex gap-1 h-32 items-end">
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ height: [`${Math.random() * 40 + 20}%`, `${Math.random() * 60 + 40}%`, `${Math.random() * 40 + 20}%`] }}
                                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                                className="w-1 bg-primary/20 rounded-full"
                            />
                        ))}
                    </div>
                </div>

                <div className="glass-card p-4 rounded-xl border-white/5 bg-black/40 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <span className="text-[6px] font-pixel text-primary/40 uppercase">Sync_Status</span>
                        <div className="flex gap-1">
                            {achievementsList.map(a => (
                                <div
                                    key={a.id}
                                    className={`w-1.5 h-1.5 rounded-full ${unlockedAchievements.includes(a.id) ? 'bg-primary shadow-[0_0_5px_var(--primary-color)]' : 'bg-white/5'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ═══ TOP HEADER BAR ═══ */}
            <header className="fixed top-0 right-0 w-full lg:w-[calc(100%-80px)] xl:w-[calc(100%-96px)] z-[900] bg-black/30 backdrop-blur-xl border-b border-white/5">
                {/* Scroll Progress Bar */}
                <motion.div
                    className="absolute bottom-[-1px] left-0 h-[2px] bg-gradient-to-r from-primary via-primary/80 to-secondary z-50 shadow-[0_0_15px_var(--primary-color)]"
                    style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
                />
                <div className="flex justify-between items-center px-4 sm:px-8 py-3 text-[10px] font-mono tracking-widest">
                    {/* Left: Brand + Status */}
                    <div className="flex gap-3 sm:gap-6 items-center">
                        <motion.div
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-xl border border-primary/20"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            <span className="text-primary font-pixel text-[8px] tracking-[0.15em]">FAISY_CORE_3.0</span>
                        </motion.div>
                        <div className="hidden sm:flex items-center gap-2 opacity-40">
                            <div className="h-3 w-px bg-white/20" />
                            <span className="text-white text-[8px] uppercase tracking-[0.3em]">{navItems[activeNavIndex]?.label}</span>
                        </div>
                    </div>
                    {/* Right: Clock + Status */}
                    <div className="flex items-center gap-3 sm:gap-6">
                        <div className="hidden sm:flex items-center gap-4 opacity-30">
                            <span className="text-[7px] font-pixel text-white uppercase tracking-widest">SYS_OK</span>
                            <div className="flex gap-1">
                                {[...Array(4)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ opacity: [0.2, 1, 0.2] }}
                                        transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                                        className="w-[2px] h-3 bg-primary rounded-full"
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="font-pixel text-[9px] text-white/60 flex items-center gap-2">
                            <span className="opacity-40">//</span>
                            {clock}
                        </div>
                    </div>
                </div>
            </header>

            {/* ═══ DESKTOP SIDEBAR ═══ */}
            <aside className="fixed left-0 top-0 h-full w-20 xl:w-24 z-[1001] hidden lg:flex flex-col items-center bg-black/50 backdrop-blur-2xl border-r border-white/5">
                {/* Logo Badge */}
                <div className="w-full flex flex-col items-center pt-5 pb-4 border-b border-white/5">
                    <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/20 border border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.15)] cursor-default"
                    >
                        <span className="font-pixel text-primary text-[8px] leading-none">FC</span>
                    </motion.div>
                </div>

                {/* Nav Items */}
                <div className="flex flex-col items-center gap-1 flex-1 py-4 w-full px-2 relative">
                    {navItems.map((item, index) => (
                        <div key={item.id} className="relative group/navitem w-full">
                            <motion.button
                                onClick={() => { item.onClick(); setActiveNavIndex(index); }}
                                whileTap={{ scale: 0.92 }}
                                className={`relative w-full h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors duration-200 cursor-pointer
                                    ${activeNavIndex === index
                                        ? 'text-primary'
                                        : 'text-white/25 hover:text-white/60'
                                    }`}
                            >
                                {/* Active background glow */}
                                {activeNavIndex === index && (
                                    <motion.div
                                        layoutId="navActiveBg"
                                        className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/20"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                {/* Active left accent bar */}
                                {activeNavIndex === index && (
                                    <motion.div
                                        layoutId="navAccentBar"
                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r-full shadow-[2px_0_8px_var(--primary-color)]"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <div className={`relative z-10 transition-transform duration-200 ${activeNavIndex === index ? 'scale-110' : 'scale-100 group-hover/navitem:scale-110'}`}>
                                    {React.cloneElement(item.icon as React.ReactElement, { size: 17 })}
                                </div>
                                <span className={`relative z-10 text-[5px] font-pixel tracking-[0.15em] transition-opacity duration-200 ${activeNavIndex === index ? 'opacity-80' : 'opacity-0 group-hover/navitem:opacity-50'}`}>
                                    {item.label}
                                </span>
                            </motion.button>

                            {/* Hover Tooltip */}
                            <div className="pointer-events-none absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 z-[2000] opacity-0 group-hover/navitem:opacity-100 transition-all duration-200 translate-x-[-4px] group-hover/navitem:translate-x-0">
                                <div className="px-3 py-1.5 bg-black/95 border border-white/10 rounded-lg shadow-xl whitespace-nowrap">
                                    <span className="text-[8px] font-pixel text-white/80 tracking-widest">{item.label}</span>
                                </div>
                                {/* Arrow */}
                                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-black/95" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col items-center gap-3 pb-5 pt-2 border-t border-white/5 w-full px-2">
                    {/* Section progress pips */}
                    <div className="flex flex-col gap-1 items-center mb-1">
                        {navItems.map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ opacity: i === activeNavIndex ? 1 : 0.15, scaleX: i === activeNavIndex ? 1 : 0.5 }}
                                className="w-3 h-[2px] rounded-full bg-primary"
                            />
                        ))}
                    </div>
                    {/* Theme toggle */}
                    <motion.button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 rounded-xl glass-card hover:bg-primary/20 hover:border-primary/40 transition-all duration-300 flex items-center justify-center text-white/40 hover:text-primary"
                    >
                        {theme === 'dark'
                            ? <Sun size={16} className="transition-transform duration-500 hover:rotate-90" />
                            : <Moon size={16} />}
                    </motion.button>
                    {/* System status dot */}
                    <div className="flex flex-col items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_6px_var(--primary-color)]" />
                        <span className="text-[4px] font-pixel text-primary/40 tracking-widest">LIVE</span>
                    </div>
                </div>
            </aside>

            {/* ═══ MOBILE BOTTOM NAV ═══ */}
            <nav className="fixed bottom-0 left-0 right-0 z-[1001] lg:hidden">
                {/* Glassmorphic container */}
                <div className="mx-3 mb-3 rounded-2xl bg-black/70 backdrop-blur-2xl border border-white/10 shadow-[0_-4px_40px_rgba(0,0,0,0.5)] overflow-hidden">
                    {/* Top progress glow line */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                    <div className="flex justify-around items-center px-1 py-2">
                        {navItems.map((item, index) => (
                            <motion.button
                                key={item.id}
                                onClick={() => { item.onClick(); setActiveNavIndex(index); }}
                                whileTap={{ scale: 0.85 }}
                                className="relative flex flex-col items-center justify-center gap-0.5 px-2 py-2 rounded-xl flex-1 transition-colors duration-200"
                            >
                                {/* Active glow bg */}
                                {activeNavIndex === index && (
                                    <motion.div
                                        layoutId="mobileActiveBg"
                                        className="absolute inset-0 rounded-xl bg-primary/15"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                {/* Active top pip */}
                                {activeNavIndex === index && (
                                    <motion.div
                                        layoutId="mobileActivePip"
                                        className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary shadow-[0_0_6px_var(--primary-color)]"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <div className={`relative z-10 transition-all duration-200 ${activeNavIndex === index ? 'text-primary scale-110' : 'text-white/30'}`}>
                                    {React.cloneElement(item.icon as React.ReactElement, { size: 19 })}
                                </div>
                                <span className={`relative z-10 text-[8px] font-pixel tracking-widest transition-all duration-200 ${activeNavIndex === index ? 'text-primary opacity-100' : 'text-white/20 opacity-60'}`}>
                                    {item.label}
                                </span>
                            </motion.button>
                        ))}
                        {/* Theme toggle */}
                        <motion.button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            whileTap={{ scale: 0.85 }}
                            className="relative flex flex-col items-center justify-center gap-0.5 px-2 py-2 rounded-xl flex-shrink-0 text-white/30 hover:text-white/60 transition-colors duration-200"
                        >
                            <div className="relative z-10">
                                {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
                            </div>
                            <span className="text-[8px] font-pixel tracking-widest text-white/20">THEME</span>
                        </motion.button>
                    </div>
                </div>
            </nav>

            <main className="lg:ml-20 xl:ml-24 pt-16 pb-24 lg:pb-0 overflow-x-hidden">
                {/* Hero Section */}
                <section
                    id="hero"
                    className="min-h-screen flex items-center justify-center p-4 md:p-8 relative overflow-hidden"
                >
                    <div className="container max-w-7xl mx-auto relative z-10 py-20 flex flex-col items-center justify-center text-center">
                        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center relative z-10 px-4">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="glass-card rounded-[30px] md:rounded-[40px] bg-[var(--terminal-bg)] backdrop-blur-3xl border-[var(--glass-border)] p-0 overflow-hidden shadow-2xl relative group border-t border-white/10 w-full"
                            >
                                <div className="bg-black/20 px-4 md:px-6 py-3 md:py-4 flex gap-2 border-b border-white/5 items-center">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/30"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/30"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400/30"></div>
                                    <div className="ml-3 text-[8px] font-pixel opacity-30 uppercase tracking-[0.2em] font-bold">Terminal_IO</div>
                                </div>
                                <div className="p-6 md:p-10 font-mono text-primary text-left relative">
                                    {/* Decorative Corner Brackets */}
                                    <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/10 pointer-events-none group-hover:border-primary/40 transition-colors"></div>
                                    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10 pointer-events-none group-hover:border-primary/40 transition-colors"></div>
                                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/10 pointer-events-none group-hover:border-primary/40 transition-colors"></div>
                                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/10 pointer-events-none group-hover:border-primary/40 transition-colors"></div>

                                    {/* Scanning Line */}
                                    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03]">
                                        <motion.div
                                            animate={{ y: ['0%', '100%'] }}
                                            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                            className="w-full h-20 bg-gradient-to-b from-transparent via-primary to-transparent"
                                        />
                                    </div>

                                    {/* Game HUD Elements */}
                                    <div className="absolute top-4 right-6 flex flex-col gap-2 opacity-50">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[8px] font-pixel text-red-500 w-4">HP</span>
                                            <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                                                <motion.div
                                                    animate={{ width: ['100%', '80%', '100%'] }}
                                                    transition={{ duration: 5, repeat: Infinity }}
                                                    className="h-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[8px] font-pixel text-blue-500 w-4">MP</span>
                                            <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                                                <motion.div
                                                    animate={{ width: ['100%', '100%', '90%', '100%'] }}
                                                    transition={{ duration: 7, repeat: Infinity }}
                                                    className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[8px] font-pixel text-yellow-500 w-4">XP</span>
                                            <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                                                <motion.div
                                                    style={{ width: xpWidth }}
                                                    className="h-full bg-yellow-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4 items-center mb-6 md:mb-8 opacity-20">
                                        <span className="text-white/20 select-none text-[10px]">0x00FF</span>
                                        <div className="h-[1px] flex-1 bg-gradient-to-r from-white/5 to-transparent"></div>
                                        <span className="text-[8px] font-pixel text-primary animate-pulse">STATUS: ONLINE</span>
                                    </div>

                                    <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-pixel text-white leading-loose drop-shadow-2xl md:translate-y-[-20px]">
                                        <GlitchText text="FAISY" /> <span className="text-primary"><GlitchText text="PORTFOLIO" /></span><br />
                                        <span className="text-sm md:text-xl block mt-4 font-mono text-white/40 tracking-[0.3em] uppercase">Software Developer</span><br />
                                        <span className="text-[10px] md:text-xs block mt-2 font-pixel text-secondary tracking-widest opacity-60">AI_ASSISTED_V3.0</span>
                                    </h1>

                                    {/* Typewriter subtitle */}
                                    <div className="mt-4 flex items-center gap-2 font-mono text-[10px] text-white/30 tracking-widest">
                                        <span className="text-primary/60">&gt;&gt;</span>
                                        <span>{typewriterText}</span>
                                        <span className="typewriter-cursor h-3" />
                                    </div>

                                    <div className="mt-10 flex flex-wrap gap-8 items-center border-t border-white/5 pt-6">
                                        <div className="flex flex-col gap-1">
                                            <p className="font-pixel text-white/10 text-[7px] uppercase tracking-tighter">Memory_Usage</p>
                                            <div className="flex gap-0.5">
                                                {[...Array(10)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        animate={{ opacity: [0.1, 1, 0.1] }}
                                                        transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                                                        className={`w-1.5 h-1.5 ${i < 7 ? 'bg-primary/40' : 'bg-white/5'}`}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        <p className="font-mono text-white/40 text-[9px] tracking-widest uppercase flex items-center gap-3">
                                            <span className="w-2 h-2 rounded-full bg-primary/20 flex items-center justify-center">
                                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_5px_var(--primary-color)]"></span>
                                            </span>
                                            System_Ready
                                        </p>

                                        <div className="text-[8px] font-pixel text-white/10 ml-auto flex flex-col items-end gap-1">
                                            <span>LVL_99</span>
                                            <span className="text-[6px] opacity-50 tracking-[0.2em]">NODE_SECURE</span>
                                        </div>
                                    </div>

                                    {/* ─── Social Links Strip ─── */}
                                    <div className="mt-6 pt-5 border-t border-white/5 flex flex-wrap items-center gap-2">
                                        <span className="text-[7px] font-pixel text-white/15 tracking-widest mr-1 hidden sm:inline">CONNECT://</span>
                                        {[
                                            { href: 'https://github.com/CiPEar', icon: <SiGithub size={13} />, label: 'GitHub', cls: 'hover:text-white hover:bg-white/10 hover:border-white/25 hover:shadow-[0_0_12px_rgba(255,255,255,0.08)]' },
                                            { href: 'https://www.instagram.com/fa1syyy/', icon: <Instagram size={13} />, label: 'Instagram', cls: 'hover:text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30 hover:shadow-[0_0_12px_rgba(236,72,153,0.15)]' },
                                            { href: 'https://wa.me/918848032950', icon: <MessageCircle size={13} />, label: 'WhatsApp', cls: 'hover:text-green-400 hover:bg-green-500/10 hover:border-green-500/30 hover:shadow-[0_0_12px_rgba(34,197,94,0.15)]' },
                                            { href: 'mailto:faisalbaby580@gmail.com', icon: <Mail size={13} />, label: 'Email', cls: 'hover:text-primary hover:bg-primary/10 hover:border-primary/30 hover:shadow-[0_0_12px_rgba(16,185,129,0.15)]' },
                                        ].map((s, i) => (
                                            <motion.a
                                                key={s.label}
                                                href={s.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 1.5 + i * 0.1, duration: 0.35, type: 'spring' }}
                                                whileHover={{ scale: 1.12, y: -2 }}
                                                whileTap={{ scale: 0.9 }}
                                                title={s.label}
                                                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/8 bg-white/4 text-white/25 transition-all duration-300 text-[8px] font-pixel tracking-wider ${s.cls}`}
                                            >
                                                {s.icon}
                                                <span className="hidden sm:inline">{s.label}</span>
                                            </motion.a>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>

                            {/* Avatar area */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex justify-center flex-col items-center"
                            >
                                <motion.div
                                    animate={{
                                        y: [0, -15, 0],
                                    }}
                                    transition={{
                                        duration: 6,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    whileHover={{ borderRadius: "40px" }}
                                    className="w-full max-w-[320px] aspect-square md:w-80 md:h-80 glass-card relative flex items-center justify-center group shadow-2xl overflow-visible transition-all duration-700 rounded-[40px]"
                                >
                                    {/* Rotating Border Rings - Morphing on hover */}
                                    <motion.div
                                        whileHover={{ borderRadius: "10px", rotate: 180 }}
                                        className="absolute inset-x-[-15px] inset-y-[-15px] border border-primary/30 rounded-[40px] md:rounded-[60px] animate-spin-slow opacity-20 group-hover:opacity-60 transition-all duration-1000"
                                    ></motion.div>
                                    <motion.div
                                        whileHover={{ borderRadius: "10px", rotate: -180 }}
                                        className="absolute inset-x-[-8px] inset-y-[-8px] border border-secondary/20 rounded-[40px] md:rounded-[60px] animate-spin-reverse-slow opacity-20 group-hover:opacity-40 transition-all duration-1000"
                                    ></motion.div>

                                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-inherit"></div>

                                    <motion.div
                                        whileHover={{
                                            borderRadius: "50%",
                                            scale: 1.05,
                                            boxShadow: "0 0 50px rgba(16, 185, 129, 0.3)"
                                        }}
                                        transition={{ duration: 0.8, ease: "anticipate" }}
                                        className="w-48 h-48 md:w-56 md:h-56 bg-white/5 rounded-[40px] md:rounded-[50px] group-hover:bg-primary/10 transition-colors duration-700 flex items-center justify-center relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] cursor-pointer z-10"
                                    >
                                        <motion.img
                                            src="/profile.jpg"
                                            alt="Profile"
                                            whileHover={{ scale: 1.1 }}
                                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.style.display = 'none';
                                                target.parentElement!.innerHTML = '<div class="text-primary/40"><svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>';
                                            }}
                                        />

                                        {/* Scanning Line overlay for profile */}
                                        <div className="absolute inset-x-0 h-1 bg-primary/40 top-0 animate-scan pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    </motion.div>

                                    {/* Tech Tag Floaties */}
                                    <motion.div
                                        animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="absolute -top-4 -right-4 px-3 py-1 bg-primary/20 border border-primary/40 text-[8px] font-pixel text-primary rounded-lg hidden md:block"
                                    >REACT_V18</motion.div>
                                    <motion.div
                                        animate={{ x: [0, -8, 0], y: [0, 12, 0] }}
                                        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                                        className="absolute -bottom-4 -left-4 px-3 py-1 bg-secondary/20 border border-secondary/40 text-[8px] font-pixel text-secondary rounded-lg hidden md:block"
                                    >NEURAL_NODE</motion.div>
                                </motion.div>
                                <div className="mt-10 md:mt-16 text-center w-full px-4">
                                    <Magnetic>
                                        <button className="glass-card w-full sm:w-auto px-10 py-5 rounded-2xl text-[10px] font-pixel text-white hover:bg-primary hover:text-black hover:scale-105 uppercase tracking-widest flex items-center justify-center gap-4 group transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                                            <span>Download_Resume</span>
                                            <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                                        </button>
                                    </Magnetic>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <motion.section
                    id="about"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="py-16 px-4 sm:px-6 md:px-8 md:py-28 lg:py-40 max-w-6xl mx-auto flex flex-col gap-12 md:gap-20 lg:gap-24"
                >
                    <div className="flex gap-8 items-baseline relative">
                        <motion.h2
                            animate={{ opacity: [0.05, 0.1, 0.05], x: [0, 5, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="text-5xl md:text-8xl text-primary font-pixel opacity-5 absolute -left-4 md:-left-16 -top-12 md:-top-12 select-none pointer-events-none"
                        >01</motion.h2>
                        <h2 className="text-xl sm:text-2xl md:text-4xl font-pixel text-[var(--text-color)] tracking-[0.1em] md:tracking-[0.2em] uppercase relative z-10">
                            <span className="text-primary">&gt;</span> About_Me
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
                        {/* SPEC_NODE (Left Sidebar) */}
                        <div className="lg:col-span-4 flex flex-col gap-8">
                            <PixelContainer title="SYSTEM_SPECS" className="p-8 bg-black/40 overflow-hidden group/specs relative">
                                {/* Binary Background Animation */}
                                <div className="absolute inset-0 opacity-[0.03] font-mono text-[8px] leading-tight select-none pointer-events-none overflow-hidden h-full hidden md:block">
                                    {Array.from({ length: 20 }).map((_, i) => (
                                        <motion.div
                                            key={i}
                                            animate={{ y: ['-100%', '100%'] }}
                                            transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, ease: 'linear' }}
                                        >
                                            {Math.random() > 0.5 ? '01101011010101' : '10101011010110'}
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="space-y-6 font-mono text-[10px] uppercase tracking-widest text-white/40 relative z-10">
                                    <div className="flex justify-between border-b border-white/5 pb-2 group-hover/specs:border-primary/40 transition-colors">
                                        <span className="flex items-center gap-2">
                                            <div className="w-1 h-1 bg-primary"></div>
                                            Status
                                        </span>
                                        <span className="text-primary font-bold animate-pulse">Operational</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/5 pb-2">
                                        <span>Location</span>
                                        <span className="text-white">Earth_Node_01</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/5 pb-2">
                                        <span>Specialization</span>
                                        <span className="text-secondary font-bold">Full_Stack</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/5 pb-2">
                                        <span>Uptime</span>
                                        <span className="text-white">24/7/365</span>
                                    </div>

                                    {/* Additional Specs */}
                                    <div className="grid grid-cols-2 gap-4 mt-8 pt-4 border-t border-white/5">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[7px] opacity-50">CORE_TEMP</span>
                                            <span className="text-white text-[9px]">36.5°C</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[7px] opacity-50">FAN_SPEED</span>
                                            <span className="text-white text-[9px]">2400 RPM</span>
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <div className="text-primary/60 mb-4 tracking-[0.4em] text-[8px] flex justify-between items-center">
                                            <span>Processing_Data...</span>
                                            <span className="animate-bounce">85%</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '85%' }}
                                                className="h-full bg-primary shadow-[0_0_10px_var(--primary-color)]"
                                            ></motion.div>
                                        </div>
                                    </div>
                                </div>
                            </PixelContainer>

                            <div className="hidden lg:flex flex-col gap-8 mt-auto">
                                {[
                                    { val: '05+', label: 'YEARS_XP', color: 'primary' },
                                    { val: '120+', label: 'CORE_TASKS', color: 'secondary' }
                                ].map((stat) => (
                                    <SpotlightCard key={stat.label} className="rounded-[40px] p-8 bg-black/20 flex flex-col items-center justify-center text-center shadow-lg border-white/5">
                                        <div className={`text-4xl font-pixel mb-2 ${stat.color === 'primary' ? 'text-primary' : 'text-secondary'} drop-shadow-glow`}>{stat.val}</div>
                                        <div className="text-[8px] font-pixel text-white/20 tracking-[0.4em] uppercase">{stat.label}</div>
                                    </SpotlightCard>
                                ))}
                            </div>
                        </div>

                        {/* CORE_INTEL (Main Content) */}
                        <div className="lg:col-span-8 flex flex-col gap-8">
                            <SpotlightCard className="rounded-[40px] p-6 sm:p-10 md:p-16 border-white/10 bg-black/40 shadow-3xl relative overflow-hidden group/about min-h-[300px] md:min-h-[400px]">
                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[80px] group-hover/about:bg-primary/20 transition-colors"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full blur-[80px] group-hover/about:bg-secondary/20 transition-colors"></div>

                                {/* Hologram Grid Overlay */}
                                <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--primary-color) 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>

                                {/* Corner Brackets */}
                                <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-white/5 group-hover/about:border-primary/20 transition-colors"></div>
                                <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-white/5 group-hover/about:border-primary/20 transition-colors"></div>

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_var(--primary-color)]"></div>
                                        <div className="text-[10px] font-pixel tracking-[0.5em] text-white/30 uppercase flex items-center gap-2">
                                            Core_Identification_v3.0
                                            <span className="hidden md:block w-20 h-[1px] bg-white/10"></span>
                                        </div>
                                    </div>
                                    <p className="text-2xl md:text-5xl font-light text-white leading-[1.1] tracking-tight text-balance font-pixel uppercase">
                                        AI assisted <span className="text-primary underline decoration-primary/20 underline-offset-[12px] block md:inline">developer</span>
                                    </p>
                                    <div className="mt-8 space-y-6">
                                        <p className="text-sm md:text-xl font-mono text-white/60 tracking-wide">
                                            Building the <span className="text-white font-bold">Next-Generation</span> of digital architecture with machine precision and human creativity.
                                        </p>
                                        <p className="text-sm md:text-lg font-mono text-white/30 leading-relaxed border-l-2 border-primary/20 pl-8 group-hover/about:border-primary/60 transition-colors duration-700">
                                            Specialized in high-performance frontends, robust backend logic, and innovative UI/UX.
                                            I transform complex technical requirements into seamless, premium user experiences.
                                        </p>
                                    </div>

                                    <div className="mt-12 flex flex-wrap gap-6 items-center">
                                        <motion.button
                                            onClick={() => {
                                                const link = document.createElement('a');
                                                link.href = './FAISAL_RESUME.txt';
                                                link.download = 'FAISAL_RESUME.txt';
                                                document.body.appendChild(link);
                                                link.click();
                                                document.body.removeChild(link);
                                            }}
                                            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(16,185,129,0.3)' }}
                                            whileTap={{ scale: 0.95 }}
                                            className="px-8 py-4 bg-primary text-black font-pixel text-[9px] rounded-2xl tracking-[0.2em] flex items-center gap-3 uppercase border-2 border-primary/20 hover:border-white/40 transition-all cursor-pointer relative z-[20]"
                                        >
                                            <Download size={14} className="animate-bounce" />
                                            Download_Resume
                                        </motion.button>

                                        <div className="hidden md:flex flex-col gap-1 opacity-20 hover:opacity-100 transition-opacity">
                                            <span className="text-[7px] font-pixel text-white uppercase tracking-tighter">File_Format</span>
                                            <span className="text-[7px] font-pixel text-primary uppercase">PRINTER_READY_LOG</span>
                                        </div>
                                    </div>

                                    {/* Tech Bits Overlay */}
                                    <div className="mt-auto pt-10 flex gap-4 overflow-hidden mask-fade-right">
                                        {['REACT', 'NODE', 'PYTHON', 'DOCKER', 'AWS'].map((bit) => (
                                            <span key={bit} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[8px] font-pixel text-white/20 whitespace-nowrap">
                                                {bit}_MODULE_LOADED
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </SpotlightCard>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <PixelContainer title="CORE_VALUES" className="p-10 bg-black/20 group/core relative overflow-hidden h-full">
                                    {/* Holographic Grid Overlay */}
                                    <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--primary-color) 0.5px, transparent 0.5px)', backgroundSize: '15px 15px' }}></div>

                                    {/* Scanning Line */}
                                    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.05]">
                                        <motion.div
                                            animate={{ y: ['-100%', '100%'] }}
                                            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                                            className="w-full h-1/2 bg-gradient-to-b from-transparent via-primary to-transparent"
                                        />
                                    </div>

                                    <div className="absolute top-4 right-6 flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse"></div>
                                        <span className="text-[8px] font-pixel text-primary/40 tracking-[0.2em]">VAL_SEC_01</span>
                                    </div>

                                    <div className="relative z-10">
                                        <p className="font-mono text-[12px] text-white/50 leading-relaxed uppercase tracking-wider mb-8">
                                            Precision-led development with a focus on scalability, performance, and security. I value clean architecture, consistent UI, and user-first problem solving.
                                        </p>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center text-[8px] font-pixel text-white/20">
                                                <span>PRECISION_LOAD</span>
                                                <span className="text-primary">99.9%</span>
                                            </div>
                                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: '99.9%' }}
                                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                                    className="h-full bg-primary shadow-[0_0_10px_var(--primary-color)]"
                                                />
                                            </div>
                                            <div className="flex justify-between text-[6px] font-pixel text-white/10 uppercase tracking-tighter">
                                                <span>Buffer: Optimal</span>
                                                <span>Checksum: OK</span>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Corner Accents */}
                                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/20 group-hover/core:border-primary/60 transition-colors"></div>
                                    <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/20 group-hover/core:border-primary/60 transition-colors"></div>
                                </PixelContainer>

                                <PixelContainer title="MY_MISSION" className="p-10 bg-black/20 group/mission relative overflow-hidden h-full">
                                    {/* Holographic Grid Overlay */}
                                    <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--secondary-color) 0.5px, transparent 0.5px)', backgroundSize: '15px 15px' }}></div>

                                    <div className="absolute top-4 right-6 flex items-center gap-3">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                            className="w-3 h-3 border border-secondary/40 border-t-secondary rounded-full"
                                        />
                                        <span className="text-[8px] font-pixel text-secondary/40 tracking-[0.2em]">MISSION_SYNC</span>
                                    </div>

                                    <div className="relative z-10">
                                        <p className="font-mono text-[12px] text-white/50 leading-relaxed uppercase tracking-wider mb-8">
                                            To build digital products that are fast, secure, and easy to use—bridging user needs with strong engineering and modern design.
                                        </p>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center text-[8px] font-pixel text-white/20">
                                                <span>NETWORK_STABILITY</span>
                                                <span className="text-secondary">STABLE</span>
                                            </div>
                                            <div className="flex gap-1.5 h-1">
                                                {[...Array(12)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        animate={{
                                                            opacity: [0.2, 1, 0.2],
                                                            height: ['4px', '8px', '4px']
                                                        }}
                                                        transition={{
                                                            duration: 1.5,
                                                            delay: i * 0.1,
                                                            repeat: Infinity
                                                        }}
                                                        className="flex-1 bg-secondary/40 rounded-full"
                                                    />
                                                ))}
                                            </div>
                                            <div className="mt-4 flex justify-between text-[6px] font-pixel text-white/10 uppercase tracking-tighter">
                                                <span>Uplink: Active</span>
                                                <span>Encryption: AES-256</span>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Corner Accents */}
                                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-secondary/20 group-hover/mission:border-secondary/60 transition-colors"></div>
                                    <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-secondary/20 group-hover/mission:border-secondary/60 transition-colors"></div>
                                </PixelContainer>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Journey Section */}
                <motion.section
                    id="journey"
                    className="py-16 px-4 sm:px-6 md:px-8 md:py-28 lg:py-40 max-w-6xl mx-auto overflow-hidden"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <div className="flex gap-8 items-baseline mb-10 md:mb-20 lg:mb-32 relative">
                        <motion.h2
                            animate={{ opacity: [0.05, 0.1, 0.05], x: [0, -5, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="text-5xl md:text-8xl text-primary font-pixel opacity-5 absolute -left-4 md:-left-16 -top-12 md:-top-12 select-none pointer-events-none"
                        >02</motion.h2>
                        <h2 className="text-xl sm:text-2xl md:text-4xl font-pixel text-[var(--text-color)] tracking-[0.1em] md:tracking-[0.2em] uppercase relative z-10">
                            <span className="text-primary">&gt;</span> System_Journey_Log
                        </h2>
                    </div>

                    <div className="relative">
                        {/* Vertical Timeline Line */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/20 to-transparent hidden md:block">
                            <motion.div
                                animate={{ height: ['0%', '100%'] }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                                className="w-full bg-primary shadow-[0_0_15px_var(--primary-color)]"
                            />
                        </div>

                        <div className="space-y-12 md:space-y-24">
                            {[
                                {
                                    year: "2024",
                                    title: "Full Stack Developer",
                                    company: "AI_Driven_Innovation",
                                    desc: "Developing high-performance digital solutions using React, Node.js, and modern AI tools.",
                                    side: "right",
                                    status: "CURRENT_PHASE"
                                },
                                {
                                    year: "2022",
                                    title: "+2 in Computer Science",
                                    company: "Secondary Education Board",
                                    desc: "Completed higher secondary education with a major focus on Computer Science, Mathematics, and Physics.",
                                    side: "left",
                                    status: "PHASE_COMPLETE"
                                },
                                {
                                    year: "2021",
                                    title: "Early Dev Phase",
                                    company: "Self_Learning_Node",
                                    desc: "Started building small-scale projects and mastering the fundamentals of web architecture.",
                                    side: "right",
                                    status: "INITIALIZED"
                                }
                            ].map((item, index) => (
                                <div key={index} className={`flex flex-col md:flex-row items-center justify-center gap-12 ${item.side === 'left' ? 'md:flex-row-reverse' : ''}`}>
                                    {/* Content Card */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        whileHover={{ y: -8, boxShadow: '0 30px 60px rgba(16,185,129,0.15)' }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.7, delay: index * 0.15, type: 'spring', stiffness: 120 }}
                                        className={`w-full md:w-[45%] glass-card p-6 sm:p-10 rounded-[40px] border-white/5 hover:border-primary/40 transition-colors duration-700 relative group overflow-hidden cursor-default`}
                                    >
                                        {/* Shine sweep on hover */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden rounded-[40px]">
                                            <motion.div
                                                animate={{ x: ['-100%', '200%'] }}
                                                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                                                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
                                            />
                                        </div>
                                        {/* Holographic background */}
                                        <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--primary-color) 0.5px, transparent 0.5px)', backgroundSize: '10px 10px' }}></div>

                                        {/* Technical Corner Brackets */}
                                        <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-white/5 group-hover:border-primary/20 transition-colors"></div>
                                        <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-white/5 group-hover:border-primary/20 transition-colors"></div>

                                        <div className="flex justify-between items-start mb-6">
                                            <div className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-lg text-[8px] font-pixel text-primary tracking-widest">{item.year}</div>
                                            <div className="text-[6px] font-pixel text-white/20 tracking-[0.3em] uppercase">{item.status}</div>
                                        </div>

                                        <div className="relative z-10">
                                            <h3 className="text-xl md:text-2xl font-pixel text-white mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                                            <div className="flex items-center gap-3 text-[10px] font-pixel text-primary/60 mb-6 font-bold tracking-widest uppercase">
                                                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full"></span>
                                                {item.company}
                                            </div>
                                            <p className="font-mono text-sm text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">{item.desc}</p>
                                        </div>

                                        {/* Connector Line (Desktop) */}
                                        <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-12 h-[1px] bg-gradient-to-r from-primary/40 to-transparent ${item.side === 'right' ? '-left-12' : '-right-12 rotate-180'}`}></div>
                                    </motion.div>

                                    {/* Timeline Dot */}
                                    <div className="relative z-10 hidden md:block">
                                        <motion.div
                                            animate={{
                                                scale: [1, 1.2, 1],
                                                boxShadow: ['0 0 0px var(--primary-color)', '0 0 20px var(--primary-color)', '0 0 0px var(--primary-color)']
                                            }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="w-5 h-5 rounded-full bg-black border-4 border-primary shadow-[0_0_15px_rgba(16,185,129,0.5)] flex items-center justify-center p-0.5"
                                        >
                                            <div className="w-full h-full bg-primary rounded-full animate-pulse"></div>
                                        </motion.div>
                                    </div>

                                    {/* Spacer for other side (Desktop) */}
                                    <div className="hidden md:block w-[45%]"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                {/* Skills Section */}
                <motion.section
                    id="skills"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="py-16 px-4 sm:px-6 md:px-8 md:py-28 lg:py-40"
                >
                    <div className="max-w-7xl mx-auto">
                        <div className="flex gap-8 items-baseline mb-10 md:mb-20 lg:mb-32 relative">
                            <h2 className="text-xl sm:text-2xl md:text-4xl font-pixel text-[var(--text-color)] tracking-[0.1em] md:tracking-[0.2em] uppercase relative z-10 underline decoration-primary decoration-4 md:decoration-8 underline-offset-8">Technical_Skills_&_Tools</h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
                            {/* Tech Tools Category */}
                            <div className="space-y-10 circuit-grid p-8 rounded-[40px] border border-white/5 bg-black/20">
                                <h3 className="font-pixel text-primary text-[10px] tracking-[0.4em] uppercase flex items-center gap-4 mb-12">
                                    <Zap size={16} className="text-primary animate-pulse" /> Tech_Tools_v2.0
                                </h3>
                                <div className="grid gap-6">
                                    {[
                                        { name: 'ChatGPT-4', icon: <SiOpenai size={20} /> },
                                        { name: 'Cursor_AI', icon: <Bot size={20} /> },
                                        { name: 'Lovable_v1', icon: <Zap size={20} /> },
                                        { name: 'Antigravity_Node', icon: <Bot size={20} /> }
                                    ].map((tool, idx) => (
                                        <motion.div
                                            key={tool.name}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                                            whileHover={{ x: 6, backgroundColor: 'rgba(16,185,129,0.05)' }}
                                            className="circuit-card p-6 rounded-2xl group cursor-pointer overflow-hidden relative">
                                            <div className="flex items-center gap-6 relative z-10">
                                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                                                    {tool.icon}
                                                </div>
                                                <div>
                                                    <div className="text-[11px] font-pixel text-white/80 group-hover:text-primary transition-colors tracking-widest">{tool.name}</div>
                                                    <div className="text-[9px] font-mono text-white/20 uppercase mt-2 tracking-tighter">AI_Autonomous_Assistant</div>
                                                </div>
                                            </div>
                                            {/* Circuit Lines Decor */}
                                            <div className="absolute top-0 right-4 w-[1px] h-full bg-white/5"></div>
                                            <div className="absolute top-1/2 right-0 w-8 h-[1px] bg-white/5"></div>
                                            {/* Hover arrow */}
                                            <motion.div className="ml-auto text-primary/40 opacity-0 group-hover:opacity-100 transition-all">
                                                <ArrowRight size={12} />
                                            </motion.div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Core Tech Category */}
                            <div className="space-y-10 circuit-grid p-8 rounded-[40px] border border-white/5 bg-black/20">
                                <h3 className="font-pixel text-secondary text-[10px] tracking-[0.4em] uppercase flex items-center gap-4 mb-12">
                                    <LucideCpu size={16} className="text-secondary animate-spin-slow" /> Machine_Core
                                </h3>
                                <div className="grid gap-6">
                                    {[
                                        { name: 'PYTHON_3', icon: <SiPython size={22} className="text-[#3776AB]" /> },
                                        { name: 'REACT_v18', icon: <SiReact size={22} className="text-[#61DAFB]" /> },
                                        { name: 'HTML5_CORE', icon: <SiHtml5 size={22} className="text-[#E34F26]" /> },
                                        { name: 'LINUX_KERNEL', icon: <SiLinux size={22} className="text-white" /> }
                                    ].map((tech, idx) => (
                                        <motion.div
                                            key={tech.name}
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                                            whileHover={{ x: -6, backgroundColor: 'rgba(139,92,246,0.05)' }}
                                            className="circuit-card p-6 rounded-2xl group cursor-pointer overflow-hidden relative"
                                        >
                                            <div className="flex items-center gap-6 relative z-10">
                                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-secondary/20 transition-all duration-500">
                                                    {tech.icon}
                                                </div>
                                                <div>
                                                    <div className="text-[11px] font-pixel text-white/80 group-hover:text-secondary transition-colors tracking-widest">{tech.name}</div>
                                                    <div className="text-[9px] font-mono text-white/20 uppercase mt-2">Level_Expert_Authorized</div>
                                                </div>
                                                <motion.div className="ml-auto text-secondary/40 opacity-0 group-hover:opacity-100 transition-all">
                                                    <ArrowRight size={12} />
                                                </motion.div>
                                            </div>
                                            <div className="absolute bottom-0 right-4 w-[1px] h-8 bg-secondary/10"></div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Platforms & Deployment Category */}
                            <div className="space-y-10 circuit-grid p-8 rounded-[40px] border border-white/5 bg-black/20">
                                <h3 className="font-pixel text-primary text-[10px] tracking-[0.4em] uppercase flex items-center gap-4 mb-12">
                                    <Globe size={16} className="text-primary" /> Node_Network
                                </h3>
                                <div className="grid gap-8">
                                    {[
                                        { name: 'GITHUB_PRO', desc: 'Secure_Repository', icon: <SiGithub size={40} className="text-white/20 group-hover:text-white transition-colors" /> },
                                        { name: 'VERCEL_EDGE', desc: 'Cloud_Infrastructure', icon: <SiVercel size={40} className="text-white/20 group-hover:text-white transition-colors" /> }
                                    ].map((platform, idx) => (
                                        <motion.div
                                            key={platform.name}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.15, duration: 0.6, type: 'spring', stiffness: 150 }}
                                            whileHover={{ y: -8, scale: 1.04, boxShadow: '0 20px 40px rgba(16,185,129,0.15)' }}
                                            whileTap={{ scale: 0.97 }}
                                            className="hologram-border circuit-card p-10 rounded-3xl relative overflow-hidden group text-center cursor-pointer">
                                            <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:opacity-30 transition-opacity duration-1000 rotate-12">
                                                {platform.icon}
                                            </div>
                                            <div className="relative z-10">
                                                <div className="text-xl font-pixel text-white group-hover:text-primary transition-colors tracking-[0.2em] mb-4">{platform.name}</div>
                                                <div className="text-[9px] font-mono text-primary/40 tracking-[0.4em] uppercase font-bold">{platform.desc}</div>

                                                <div className="mt-10 flex justify-center gap-3">
                                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                                        <motion.div
                                                            key={i}
                                                            animate={{ opacity: [0.2, 0.8, 0.2] }}
                                                            transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                                                            className="w-1.5 h-1.5 bg-primary/40 rounded-full"
                                                        ></motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Knowledge Transfer Section */}
                <motion.section
                    id="teaching"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="py-16 px-4 sm:px-6 md:px-8 md:py-28 lg:py-40 max-w-7xl mx-auto"
                >
                    <div className="flex gap-8 items-baseline mb-10 md:mb-20 lg:mb-32 relative">
                        <motion.h2
                            animate={{ opacity: [0.05, 0.1, 0.05], x: [0, 5, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="text-5xl md:text-8xl text-primary font-pixel opacity-5 absolute -left-4 md:-left-16 -top-12 md:-top-12 select-none pointer-events-none"
                        >03</motion.h2>
                        <h2 className="text-xl sm:text-2xl md:text-4xl font-pixel text-[var(--text-color)] tracking-[0.1em] md:tracking-[0.2em] uppercase relative z-10">
                            <span className="text-primary">&gt;</span> Knowledge_Transfer
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
                        {/* Video Embed */}
                        <PixelContainer title="VISUAL_MODULE" className="p-2 bg-black/40 overflow-hidden relative group/video">
                            {/* Decorative scanning line */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-primary/20 animate-scan z-20 pointer-events-none"></div>

                            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 relative z-10">
                                <iframe
                                    className="w-full h-full"
                                    src="https://www.youtube.com/embed/w4rG5GY9IlA?si=Mia7nuI11SppKYXj"
                                    title="Knowledge Transfer Module"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                ></iframe>
                            </div>

                            {/* Corner bracket accents */}
                            <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-primary/40 opacity-0 group-hover/video:opacity-100 transition-opacity"></div>
                            <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-primary/40 opacity-0 group-hover/video:opacity-100 transition-opacity"></div>
                        </PixelContainer>

                        {/* Description Text */}
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-4 px-4 py-2 bg-primary/5 border border-primary/20 rounded-full">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_var(--primary-color)]"></div>
                                <span className="text-[10px] font-pixel text-primary tracking-widest uppercase">Instructor_Mode: Active</span>
                            </div>

                            <h3 className="text-3xl font-pixel text-white leading-tight uppercase">
                                Synchronizing <span className="text-primary">Intelligence</span> Through Mentorship
                            </h3>

                            <div className="space-y-6 font-mono text-white/40 leading-relaxed text-lg border-l-2 border-white/5 pl-8">
                                <p>
                                    Beyond writing line-after-line of code, I have a deep-rooted passion for <span className="text-white">technical education</span>. There's a unique satisfaction in breaking down complex architectural patterns into digestible intelligence.
                                </p>
                                <p>
                                    Teaching isn't just a hobby—it's a <span className="text-primary font-bold">core system requirement</span>. I love helping others debug their logic and scale their potential, bridging the gap between confusion and mastery.
                                </p>
                            </div>

                            <div className="pt-8 grid grid-cols-2 gap-8">
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/10 group hover:border-primary/40 transition-colors">
                                    <div className="text-2xl font-pixel text-primary mb-2">15k+</div>
                                    <div className="text-[8px] font-pixel text-white/20 uppercase tracking-widest">Nodes_Educated</div>
                                </div>
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/10 group hover:border-primary/40 transition-colors">
                                    <div className="text-2xl font-pixel text-white mb-2">500+</div>
                                    <div className="text-[8px] font-pixel text-white/20 uppercase tracking-widest">Logic_Simulations</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Projects Section */}
                <motion.section
                    id="projects"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="py-16 px-4 sm:px-6 md:px-8 md:py-28 lg:py-40 max-w-7xl mx-auto"
                >
                    <div className="flex gap-8 items-baseline mb-10 md:mb-20 lg:mb-32 relative">
                        <h2 className="text-xl sm:text-2xl md:text-4xl font-pixel text-[var(--text-color)] tracking-[0.1em] md:tracking-[0.2em] uppercase relative z-10 underline decoration-secondary decoration-4 md:decoration-8 underline-offset-8">Featured_Projects</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:gap-20">
                        {[
                            {
                                id: '0x01',
                                title: 'FILM4U_AI',
                                desc: 'Advanced AI movie recommendation engine with neural search.',
                                tags: ['REACT', 'GEMINI', 'TAILWIND'],
                                stats: { CPU: '18%', RAM: '256MB' },
                                link: 'https://film4uai-seven.vercel.app/',
                                image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop'
                            },
                            {
                                id: '0x02',
                                title: 'NEURAL_VISUALIZER',
                                desc: 'Dynamic data-mapping engine with real-time AI heuristics.',
                                tags: ['REACT', 'Framer', 'AI'],
                                stats: { CPU: '24%', RAM: '128MB' },
                                link: '#',
                                image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
                            },
                            {
                                id: '0x03',
                                title: 'TERMINAL_CORE',
                                desc: 'Cloud-native terminal environment for parallel execution.',
                                tags: ['NODE', 'DOCKER', 'K8S'],
                                stats: { CPU: '12%', RAM: '512MB' },
                                link: '#',
                                image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1974&auto=format&fit=crop'
                            },
                            {
                                id: '0x04',
                                title: 'QUANTUM_PAY',
                                desc: 'High-speed payment protocol for decentralized networks.',
                                tags: ['WEB3', 'GO', 'SQL'],
                                stats: { CPU: '5%', RAM: '64MB' },
                                link: '#',
                                image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2032&auto=format&fit=crop'
                            }
                        ].map((project, pi) => (
                            <motion.a
                                key={project.title}
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: pi * 0.12, duration: 0.7, type: 'spring', stiffness: 100 }}
                                whileHover={{ y: -10, boxShadow: '0 40px 80px rgba(16,185,129,0.12)' }}
                            >
                                <PixelContainer
                                    title={`PRJ_${project.id}`}
                                    className="group/prj p-0 overflow-hidden bg-black/40 transition-all duration-1000 border-white/5 hover:border-primary/40 cursor-pointer"
                                >
                                    <div className="h-full w-full relative">
                                        <div className="h-64 bg-black relative flex items-center justify-center overflow-hidden">
                                            {/* Project Image */}
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover/prj:opacity-50 group-hover/prj:scale-110 transition-all duration-[2s]"
                                            />

                                            {/* Dynamic Grid Background */}
                                            <div className="absolute inset-0 opacity-[0.05] group-hover/prj:opacity-20 transition-opacity" style={{ backgroundImage: 'linear-gradient(var(--primary-color) 1px, transparent 1px), linear-gradient(90deg, var(--primary-color) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>

                                            {/* Floating ID Tag */}
                                            <div className="absolute top-6 left-6 z-20 px-2 py-1 bg-primary/10 border border-primary/20 rounded text-[6px] font-pixel text-primary group-hover/prj:bg-primary group-hover/prj:text-black transition-all">
                                                SEC_LINK_{project.id}
                                            </div>

                                            <div className="text-[140px] font-pixel opacity-[0.03] text-white select-none absolute top-1/2 -translate-y-1/2 group-hover/prj:scale-110 group-hover/prj:opacity-[0.05] transition-all duration-[3s]">
                                                {project.id.slice(-2)}
                                            </div>

                                            <div className="absolute bottom-6 left-8 right-8 z-20 flex justify-between items-end">
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse"></span>
                                                        <span className="text-[8px] font-pixel text-white/40 tracking-widest uppercase">Allocation_Stats:</span>
                                                    </div>
                                                    <div className="flex gap-4 font-mono text-[9px] text-white/20 group-hover/prj:text-white/40 transition-colors">
                                                        <span className="border-l border-white/10 pl-2">CPU: {project.stats.CPU}</span>
                                                        <span className="border-l border-white/10 pl-2">RAM: {project.stats.RAM}</span>
                                                    </div>
                                                </div>
                                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover/prj:border-primary/40 group-hover/prj:bg-primary/10 transition-all">
                                                    <ExternalLink size={14} className="text-white/20 group-hover/prj:text-primary transition-colors" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-6 sm:p-10 space-y-8 md:space-y-10">
                                            <div className="space-y-4">
                                                <h3 className="font-pixel text-lg text-white group-hover/prj:text-primary transition-colors tracking-[0.2em] uppercase">{project.title}</h3>
                                                <p className="font-mono text-[13px] text-white/30 leading-relaxed group-hover/prj:text-white/40 transition-colors">{project.desc}</p>
                                            </div>

                                            <div className="flex flex-wrap gap-3">
                                                {project.tags.map(tag => (
                                                    <span key={tag} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[7px] font-pixel text-white/20 group-hover/prj:text-primary/60 group-hover/prj:border-primary/10 transition-all uppercase tracking-tighter">
                                                        {tag}_MOD
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Shine-sweep on hover */}
                                        <div className="absolute inset-0 opacity-0 group-hover/prj:opacity-100 transition-opacity duration-500 pointer-events-none z-30 overflow-hidden">
                                            <motion.div
                                                animate={{ x: ['-100%', '250%'] }}
                                                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 3 }}
                                                className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/8 to-transparent skew-x-12"
                                            />
                                        </div>
                                        {/* Glass Overlay Glow */}
                                        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent group-hover/prj:via-primary/60 transition-all duration-700"></div>
                                    </div>
                                </PixelContainer>
                            </motion.a>
                        ))}
                    </div>
                </motion.section>

                {/* Services / What I Do Section */}
                <motion.section
                    id="services"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="py-16 px-4 sm:px-6 md:px-8 md:py-28 lg:py-40 max-w-7xl mx-auto"
                >
                    <div className="flex gap-8 items-baseline mb-10 md:mb-20 lg:mb-32 relative">
                        <h2 className="text-xl sm:text-2xl md:text-4xl font-pixel text-[var(--text-color)] tracking-[0.1em] md:tracking-[0.2em] uppercase relative z-10 underline decoration-primary decoration-4 md:decoration-8 underline-offset-8">What_I_Build</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {[
                            { icon: <Code2 size={24} />, title: 'Frontend_Architecture', desc: 'Crafting high-fidelity user interfaces with React, TypeScript, and Framer Motion. Focused on performance, accessibility, and pixel-perfect execution.', color: 'primary', tag: 'UI • UX • MOTION' },
                            { icon: <Layers size={24} />, title: 'Full_Stack_Systems', desc: 'Developing scalable backend architectures using Node.js and distributed databases. Integrated API solutions for high-traffic environments.', color: 'secondary', tag: 'NODE • SQL • API' },
                            { icon: <Rocket size={24} />, title: 'AI_Implementation', desc: 'Leveraging state-of-the-art LLMs to build autonomous agents and intelligent automation workflows that transcend traditional logic.', color: 'primary', tag: 'GPT • AGENTS • AI' },
                            { icon: <Shield size={24} />, title: 'DevOps_Logistics', desc: 'Orchestrating robust CI/CD pipelines and cloud-native deployments. Containerized scaling via Docker and Kubernetes clusters.', color: 'secondary', tag: 'CI/CD • K8S • CLOUD' },
                        ].map((svc, i) => (
                            <motion.div
                                key={svc.title}
                                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12, duration: 0.7, type: 'spring', stiffness: 120 }}
                                whileHover={{ y: -12, scale: 1.02, boxShadow: svc.color === 'primary' ? '0 30px 60px rgba(16,185,129,0.18)' : '0 30px 60px rgba(139,92,246,0.18)' }}
                                whileTap={{ scale: 0.98 }}
                                className="glass-card p-6 sm:p-10 rounded-[40px] border border-white/5 transition-colors duration-500 group cursor-default flex flex-col gap-8 relative overflow-hidden"
                            >
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                    style={{ background: svc.color === 'primary' ? 'radial-gradient(circle at 50% 0%, rgba(16,185,129,0.1) 0%, transparent 70%)' : 'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.1) 0%, transparent 70%)' }}
                                />
                                {/* Shine sweep */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden rounded-[40px]">
                                    <motion.div
                                        animate={{ x: ['-100%', '250%'] }}
                                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5 }}
                                        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/6 to-transparent skew-x-12"
                                    />
                                </div>

                                <motion.div
                                    whileHover={{ scale: 1.15, rotate: 8 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    className={`w-14 h-14 rounded-[22px] flex items-center justify-center border transition-all duration-500 ${svc.color === 'primary'
                                        ? 'bg-primary/5 border-primary/20 text-primary group-hover:bg-primary group-hover:text-black group-hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]'
                                        : 'bg-secondary/5 border-secondary/20 text-secondary group-hover:bg-secondary group-hover:text-white group-hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]'
                                        }`}
                                >
                                    {svc.icon}
                                </motion.div>

                                <div className="space-y-4">
                                    <h3 className="font-pixel text-[10px] text-white/90 group-hover:text-primary transition-colors tracking-[0.2em] uppercase">{svc.title}</h3>
                                    <p className="font-mono text-[12px] text-white/30 leading-relaxed group-hover:text-white/50 transition-colors">{svc.desc}</p>
                                </div>

                                <div className="mt-auto pt-6 border-t border-white/5 flex justify-between items-center">
                                    <span className="text-[7px] font-pixel text-white/10 group-hover:text-primary/40 transition-colors tracking-widest">{svc.tag}</span>
                                    <div className={`w-1 h-1 rounded-full ${svc.color === 'primary' ? 'bg-primary/20 animate-pulse' : 'bg-secondary/20 animate-pulse'}`}></div>
                                </div>

                                {/* Technical Corner Spec */}
                                <div className="absolute top-4 right-4 text-[6px] font-mono text-white/5 uppercase select-none">Svc_Node_{i + 1}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Stats Counter Section */}
                <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 border-t border-white/5">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex gap-6 md:gap-12 items-center mb-10 md:mb-20 opacity-40">
                            <span className="text-[8px] md:text-[10px] font-pixel text-primary tracking-[0.3em] md:tracking-[0.5em] uppercase">Impact_Metrics</span>
                            <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent"></div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 lg:gap-24 text-center">
                            {[
                                { value: 5, suffix: '+', label: 'YEARS\nBUILDING' },
                                { value: 120, suffix: '+', label: 'NODES\nDEPLOYED' },
                                { value: 99, suffix: '%', label: 'LOGIC\nPRECISION' },
                                { value: 24, suffix: '/7', label: 'UPLINK\nACTIVE' },
                            ].map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex flex-col items-center gap-6 group/stat"
                                >
                                    <div className="relative">
                                        <div className="text-2xl md:text-3xl font-pixel text-white group-hover/stat:text-primary transition-colors duration-500 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                                            <AnimatedCounter value={stat.value} />
                                            <span className="text-sm opacity-40 ml-1 font-mono">{stat.suffix}</span>
                                        </div>
                                        {/* Background Pulse */}
                                        <div className="absolute inset-0 bg-primary/5 blur-xl rounded-full scale-125 opacity-0 group-hover/stat:opacity-100 transition-opacity"></div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-0.5 w-8 bg-primary/20 mx-auto group-hover/stat:w-12 transition-all duration-500"></div>
                                        <div className="text-[9px] font-pixel text-white/20 group-hover/stat:text-white/40 tracking-[0.4em] uppercase whitespace-pre-line transition-colors">
                                            {stat.label}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Scrolling Tech Marquee */}
                <div className="py-20 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-transparent z-20 pointer-events-none" />
                    <motion.div
                        className="flex gap-12 items-center relative z-10"
                        animate={{ x: ['0%', '-50%'] }}
                        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                        style={{ width: 'max-content' }}
                    >
                        {[...Array(2)].map((_, repeat) => (
                            <React.Fragment key={repeat}>
                                {[
                                    { icon: <SiReact size={18} className="text-[#61DAFB]" />, name: 'REACT' },
                                    { icon: <SiTypescript size={18} className="text-[#3178C6]" />, name: 'TYPESCRIPT' },
                                    { icon: <SiNextdotjs size={18} className="text-white" />, name: 'NEXT.JS' },
                                    { icon: <SiNodedotjs size={18} className="text-[#339933]" />, name: 'NODE.JS' },
                                    { icon: <SiPython size={18} className="text-[#3776AB]" />, name: 'PYTHON' },
                                    { icon: <SiTailwindcss size={18} className="text-[#06B6D4]" />, name: 'TAILWIND' },
                                    { icon: <SiFigma size={18} className="text-[#F24E1E]" />, name: 'FIGMA' },
                                    { icon: <SiDocker size={18} className="text-[#2496ED]" />, name: 'DOCKER' },
                                    { icon: <SiVercel size={18} className="text-white" />, name: 'VERCEL' },
                                    { icon: <SiGithub size={18} className="text-white" />, name: 'GITHUB' },
                                    { icon: <SiOpenai size={18} className="text-white" />, name: 'OPENAI' },
                                    { icon: <SiFramer size={18} className="text-white" />, name: 'FRAMER' },
                                ].map((tech, idx) => (
                                    <div key={`${repeat}-${idx}`} className="flex items-center gap-4 px-8 py-5 border border-white/5 bg-white/5 rounded-2xl hover:border-primary/30 text-white/20 hover:text-primary transition-all duration-500 text-[9px] font-pixel tracking-[0.2em] whitespace-nowrap flex-shrink-0 group">
                                        <div className="group-hover:scale-125 transition-transform duration-500 opacity-40 group-hover:opacity-100">
                                            {tech.icon}
                                        </div>
                                        <span>{tech.name}</span>
                                    </div>
                                ))}
                            </React.Fragment>
                        ))}
                    </motion.div>
                </div>

                {/* Contact Section */}
                <motion.section
                    id="contact"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="py-16 px-4 sm:px-6 md:px-8 md:py-28 lg:py-40 max-w-5xl mx-auto"
                >
                    <PixelContainer title="CONTACT_ME" className="max-w-4xl mx-auto relative overflow-hidden shadow-[8px_8px_0_0_rgba(16,185,129,0.1)] md:shadow-[16px_16px_0_0_rgba(16,185,129,0.1)]">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary/30"></div>
                        <h2 className="text-lg sm:text-xl md:text-2xl font-pixel text-[var(--text-color)] mb-8 md:mb-16 text-center tracking-[0.1em] md:tracking-[0.3em] uppercase">Establish_Connection</h2>

                        <form
                            className="space-y-12 relative z-10"
                            onSubmit={async (e) => {
                                e.preventDefault();
                                const form = e.target as HTMLFormElement;
                                const btn = form.querySelector('button') as HTMLButtonElement;
                                const originalText = btn.innerText;

                                btn.innerText = '[ TRANSMITTING_DATA... ]';
                                btn.disabled = true;

                                try {
                                    const formData = new FormData(form);
                                    const response = await fetch("https://formspree.io/f/faisalbaby580@gmail.com", {
                                        method: "POST",
                                        body: formData,
                                        headers: {
                                            'Accept': 'application/json'
                                        }
                                    });

                                    if (response.ok) {
                                        confetti({
                                            particleCount: 150,
                                            spread: 70,
                                            origin: { y: 0.6 },
                                            colors: ['#10b981', '#ffffff', '#3b82f6']
                                        });
                                        btn.innerText = '[ TRANSMISSION_SUCCESSFUL ]';
                                        form.reset();
                                        setTimeout(() => {
                                            btn.innerText = originalText;
                                            btn.disabled = false;
                                        }, 3000);
                                    } else {
                                        throw new Error();
                                    }
                                } catch (error) {
                                    btn.innerText = '[ TRANSMISSION_FAILED ]';
                                    setTimeout(() => {
                                        btn.innerText = originalText;
                                        btn.disabled = false;
                                    }, 3000);
                                }
                            }}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                <div className="group">
                                    <label className="block text-[8px] mb-4 font-pixel text-white/30 tracking-widest uppercase">contact_name</label>
                                    <input required name="name" type="text" placeholder="YOUR_NAME" className="w-full bg-black border-4 border-[var(--text-color)] p-4 md:p-6 text-white font-mono text-sm outline-none focus:border-primary transition-all placeholder:text-white/10" />
                                </div>
                                <div className="group">
                                    <label className="block text-[8px] mb-4 font-pixel text-white/30 tracking-widest uppercase">contact_email</label>
                                    <input required name="email" type="email" placeholder="YOUR_EMAIL@XYZ.COM" className="w-full bg-black border-4 border-[var(--text-color)] p-4 md:p-6 text-white font-mono text-sm outline-none focus:border-primary transition-all placeholder:text-white/10" />
                                </div>
                            </div>
                            <div className="group">
                                <label className="block text-[8px] mb-4 font-pixel text-[var(--text-muted)] tracking-widest uppercase">data_packet</label>
                                <textarea required name="message" placeholder="TRANSMIT_PAYLOAD" className="w-full bg-black border-4 border-[var(--text-color)] p-6 text-[var(--text-color)] font-mono text-sm outline-none focus:border-primary transition-all min-h-[160px] placeholder:text-[var(--text-muted)]/20 resize-none"></textarea>
                            </div>
                            <button type="submit" className="retro-btn w-full py-5 md:py-8 text-xs md:text-sm">
                                [ EXECUTE_TRANSMISSION ]
                            </button>
                        </form>

                        <div className="mt-16 pt-12 border-t-4 border-[var(--text-color)] flex flex-wrap justify-center gap-10">
                            {[
                                { name: 'WHATSAPP', icon: <MessageCircle size={14} />, href: 'https://wa.me/918848032950' },
                                { name: 'INSTAGRAM', icon: <Instagram size={14} />, href: 'https://www.instagram.com/fa1syyy/' },
                                { name: 'GITHUB', icon: <SiGithub size={14} />, href: 'https://github.com/CiPEar' },
                                { name: 'E_MAIL', icon: <Mail size={14} />, href: 'mailto:faisalbaby580@gmail.com' }
                            ].map(link => (
                                <a key={link.name} href={link.href} className="flex items-center gap-2 font-pixel text-[8px] tracking-widest hover:text-primary transition-all duration-300 group">
                                    <span className="opacity-40 group-hover:opacity-100 transition-opacity">{link.icon}</span>
                                    <span className="translate-y-[1px]">_{link.name}</span>
                                </a>
                            ))}
                        </div>
                    </PixelContainer>
                </motion.section>

                <footer className="py-16 md:py-28 lg:py-32 border-t border-[var(--border-color)] relative overflow-hidden bg-black/40">
                    <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

                    <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                        {/* Footer top */}
                        <div className="flex flex-col md:flex-row justify-between items-center md:items-center gap-8 md:gap-12 mb-10 md:mb-20">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <div className="text-3xl font-pixel text-primary mb-4 tracking-tighter drop-shadow-glow">FAISY_CORE</div>
                                <div className="text-[10px] font-pixel text-white/30 tracking-[0.5em] uppercase leading-relaxed max-w-xs">
                                    Architecting the digital frontier <br />
                                    <span className="text-primary/40 block mt-2 mt-2">EST_2024_NODE</span>
                                </div>
                            </motion.div>

                            <div className="flex flex-wrap gap-4">
                                {[
                                    { label: 'GitHub', href: 'https://github.com/CiPEar', icon: <SiGithub size={22} />, bg: 'hover:bg-white/10 hover:border-white/30 hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]' },
                                    { label: 'Instagram', href: 'https://www.instagram.com/fa1syyy/', icon: <Instagram size={22} />, bg: 'hover:bg-pink-500/15 hover:border-pink-500/40 hover:text-pink-400 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]' },
                                    { label: 'WhatsApp', href: 'https://wa.me/918848032950', icon: <MessageCircle size={22} />, bg: 'hover:bg-green-500/15 hover:border-green-500/40 hover:text-green-400 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]' },
                                    { label: 'Email', href: 'mailto:faisalbaby580@gmail.com', icon: <Mail size={22} />, bg: 'hover:bg-primary/15 hover:border-primary/40 hover:text-primary hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]' },
                                ].map((link, i) => (
                                    <motion.a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1, duration: 0.5 }}
                                        whileHover={{ y: -6, scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`flex items-center gap-3 px-5 py-3 glass-card rounded-2xl border border-white/10 text-white/30 transition-all duration-400 group overflow-hidden relative ${link.bg}`}
                                    >
                                        {/* Shine */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden rounded-2xl pointer-events-none">
                                            <motion.div
                                                animate={{ x: ['-100%', '250%'] }}
                                                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                                                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                                            />
                                        </div>
                                        <span className="relative z-10">{link.icon}</span>
                                        <span className="relative z-10 text-[9px] font-pixel tracking-widest">{link.label}</span>
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative h-px w-full mb-16 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                            <motion.div
                                animate={{ x: ['-100%', '100%'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                className="absolute top-0 left-0 w-20 h-full bg-primary/60 blur-sm"
                            />
                        </div>

                        {/* Footer bottom */}
                        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
                            <div className="font-mono text-[9px] text-white/20 tracking-[0.4em] uppercase">
                                &copy; 2026 <span className="text-primary/40">Faisy_Core_v3.0</span> // Handcrafted_for_Excellence
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-3 px-4 py-2 bg-primary/5 border border-primary/10 rounded-full">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-heartbeat" />
                                    <span className="font-pixel text-[8px] text-primary/60 tracking-widest translate-y-[1px]">SYSTEM_STABLE</span>
                                </div>
                                <div className="text-[8px] font-pixel text-white/10 hidden sm:block">0x00_INIT_COMPLETE</div>
                            </div>
                        </div>
                    </div>
                </footer>

                {/* Floating Hire Me Button */}
                <motion.a
                    href="https://wa.me/918848032950"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                    }}
                    transition={{ delay: 2, type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.1, boxShadow: '0 0 40px rgba(16,185,129,0.6)' }}
                    whileTap={{ scale: 0.95 }}
                    className="fixed bottom-28 lg:bottom-12 right-6 z-[1100] bg-primary text-black font-pixel text-[9px] px-6 py-4 rounded-full shadow-2xl tracking-[0.2em] flex items-center gap-3 uppercase border-2 border-primary/20 hover:border-white/40 transition-colors"
                >
                    <motion.span
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2.5 h-2.5 rounded-full bg-black/60"
                    />
                    Hire_Me
                </motion.a>

                {/* Back to Top */}
                <motion.button
                    onClick={() => scrollTo('hero')}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    whileHover={{ y: -5, color: '#10b981' }}
                    className="fixed bottom-12 left-12 z-[1100] hidden xl:flex flex-col items-center gap-4 group"
                >
                    <div className="w-px h-20 bg-gradient-to-t from-primary/50 to-transparent group-hover:h-24 transition-all duration-500" />
                    <span className="font-pixel text-[8px] rotate-[-90deg] origin-left translate-x-[4px] tracking-[0.4em] uppercase text-white/20 group-hover:text-primary transition-colors">Back_to_Top</span>
                </motion.button>

                {/* HUD Footer Status Bar */}
                <div className="fixed bottom-0 left-0 w-full z-[1200] px-6 py-2 bg-black/80 backdrop-blur-xl border-t border-white/5 pointer-events-none hidden md:block overflow-hidden">
                    <div className="max-w-[1920px] mx-auto flex justify-between items-center relative gap-8">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                                <span className="text-[7px] font-pixel text-primary/60 tracking-[0.3em] uppercase">System_Link: Stable</span>
                            </div>
                            <div className="h-4 w-px bg-white/5"></div>
                            <div className="flex items-center gap-3">
                                <span className="text-[7px] font-pixel text-white/20 tracking-[0.3em] uppercase">Uptime:</span>
                                <span className="text-[7px] font-pixel text-white/40 tracking-[0.2em]">02:44:12:00</span>
                            </div>
                        </div>

                        <div className="flex-1 flex justify-center">
                            <div className="px-6 py-1 bg-primary/5 border border-primary/10 rounded-full flex items-center gap-4">
                                <span className="text-[6px] font-pixel text-primary/40 tracking-[0.5em] uppercase">Data_Transmission_Active</span>
                                <div className="flex gap-1">
                                    {[...Array(8)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: [2, 6, 2], opacity: [0.2, 0.5, 0.2] }}
                                            transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                                            className="w-[1px] bg-primary"
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-3">
                                <span className="text-[7px] font-pixel text-white/20 tracking-[0.3em] uppercase">Location:</span>
                                <span className="text-[7px] font-pixel text-white/40 tracking-[0.2em]">127.0.0.1 // LOCAL_OS</span>
                            </div>
                            <div className="h-4 w-px bg-white/5"></div>
                            <div className="text-[7px] font-pixel text-primary tracking-[0.4em] uppercase">Mode: Production</div>
                        </div>

                        {/* Scanning Line HUD */}
                        <motion.div
                            animate={{ x: ['-20%', '120%'] }}
                            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                            className="absolute -top-[1px] left-0 w-24 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent"
                        />
                    </div>
                </div>
            </main>
        </div >
    );
};

export default App;
