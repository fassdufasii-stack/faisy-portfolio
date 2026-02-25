// Loading Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const progressBar = document.getElementById('loader-progress');
    const statusText = document.getElementById('loader-status');

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 100) progress = 100;

        progressBar.style.width = `${progress}%`;

        if (progress > 30) statusText.textContent = 'BOOTING KERNEL...';
        if (progress > 60) statusText.textContent = 'SYNCING AI AGENTS...';
        if (progress > 90) statusText.textContent = 'ESTABLISHING HANDSHAKE...';

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    loader.style.display = 'none';
                    // Trigger terminal typing after load
                    startHeroTyping();
                }, 500);
            }, 500);
        }
    }, 100);
});

// Theme Management
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

// Check for saved theme in localStorage
const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Initial Theme Setup
if (savedTheme) {
    setTheme(savedTheme);
} else if (systemPrefersDark) {
    setTheme('dark');
} else {
    setTheme('light');
}

function setTheme(theme) {
    if (theme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        body.removeAttribute('data-theme');
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

themeToggle.addEventListener('click', () => {
    const isDark = body.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
});

// Terminal Typing Simulation
const terminalBody = document.getElementById('hero-terminal');
const typingLines = [
    { text: '$ status --system', type: 'command' },
    { text: 'SYSTEM: ONLINE', type: 'success' },
    { text: 'AI_AGENT: ACTIVE', type: 'info' },
    { text: '$ fetch --profile "faisy"', type: 'command' },
    { text: 'FETCHING... [DONE]', type: 'info' }
];

function startHeroTyping() {
    let delay = 500;
    typingLines.forEach((line, index) => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.className = 'line';

            if (line.type === 'command') {
                p.innerHTML = `<span class="prompt">$</span> ${line.text.replace('$ ', '')}`;
            } else if (line.type === 'success') {
                p.className += ' success';
                p.textContent = line.text;
            } else {
                p.textContent = line.text;
            }

            // Insert before the H1
            const h1 = terminalBody.querySelector('h1');
            terminalBody.insertBefore(p, h1);

            // Auto-scroll terminal if needed
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }, delay);
        delay += 800;
    });
}


// Contact Form Handler
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.textContent;

    btn.textContent = 'TRANSMITTING...';
    btn.disabled = true;

    setTimeout(() => {
        btn.textContent = 'SIGNAL_RECEIVED!';
        btn.classList.add('success');
        contactForm.reset();

        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            btn.classList.remove('success');
        }, 3000);
    }, 1500);
});

// Subtle Pixel Mouse Effect
const avatar = document.getElementById('avatar');
document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    // Tilt effect for avatar
    const xPos = (clientX / innerWidth - 0.5) * 20;
    const yPos = (clientY / innerHeight - 0.5) * 20;

    if (avatar) {
        avatar.style.transform = `rotateY(${xPos}deg) rotateX(${-yPos}deg)`;
    }
});

// System Clock
function updateClock() {
    const clock = document.getElementById('system-clock');
    if (clock) {
        const now = new Date();
        clock.textContent = now.toLocaleTimeString('en-US', { hour12: false });
    }
}
setInterval(updateClock, 1000);
updateClock();

// Random Terminal Logs
const randomLogs = [
    "LOG: Memory clear... OK",
    "LOG: Proxy tunnel established.",
    "LOG: Prompt optimization complete.",
    "LOG: AI agent handshake success.",
    "LOG: Cache invalidated.",
    "LOG: Scanning for security breaches... NONE"
];

function addRandomLog() {
    if (Math.random() > 0.7) {
        const log = randomLogs[Math.floor(Math.random() * randomLogs.length)];
        const p = document.createElement('p');
        p.className = 'line';
        p.style.opacity = '0.5';
        p.style.fontSize = '0.7rem';
        p.textContent = log;

        const h1 = terminalBody.querySelector('h1');
        terminalBody.insertBefore(p, h1);

        // Remove old logs to prevent clutter
        const lines = terminalBody.querySelectorAll('.line');
        if (lines.length > 15) {
            lines[0].remove();
        }
    }
}
setInterval(addRandomLog, 5000);

// Konami Code Easter Egg
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateGodMode();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateGodMode() {
    document.body.classList.toggle('god-mode');
    const status = document.body.classList.contains('god-mode') ? 'GOD_MODE: ACTIVE' : 'GOD_MODE: INACTIVE';
    alert(status);
}

// Scroll Progress Bar
window.addEventListener('scroll', () => {
    const scrollBar = document.getElementById('scroll-progress');
    if (scrollBar) {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollBar.style.width = `${scrolled}%`;
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.pixel-border, .skill-item').forEach(el => {
    observer.observe(el);
});
