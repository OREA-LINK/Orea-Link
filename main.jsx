

import { useState, useEffect, useRef, useCallback } from "react";


const FONT_HREF =
    "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Montserrat:wght@200;300;400;600&display=swap";


const SERVICES = [
    { icon: "◈", title: "Website Design", price: "From $499", featured: false, desc: "Stunning, responsive websites crafted to captivate your audience and reflect your brand's identity with precision." },
    { icon: "⬡", title: "Full-Stack Development", price: "From $1,299", featured: true, desc: "End-to-end web applications built with cutting-edge technologies — scalable, secure, and beautifully functional." },
    { icon: "◎", title: "E-Commerce Stores", price: "From $799", featured: false, desc: "High-converting online stores designed to drive sales and deliver seamless shopping experiences." },
    { icon: "⬟", title: "Landing Pages", price: "From $299", featured: false, desc: "Targeted, conversion-focused landing pages that turn visitors into loyal customers and leads." },
    { icon: "◇", title: "UI/UX Design", price: "From $399", featured: false, desc: "Human-centred design systems and prototypes that make digital experiences intuitive and memorable." },
    { icon: "⬢", title: "Maintenance & Support", price: "From $99/mo", featured: false, desc: "Ongoing care, updates, and optimisation to keep your digital presence fast, secure, and evolving." },
];

const PROCESS_STEPS = [
    { num: "01", title: "Discovery Call", desc: "We listen deeply to understand your vision, goals, and requirements. Every great build starts with a great conversation." },
    { num: "02", title: "Design & Prototype", desc: "We craft wireframes and high-fidelity designs — you see exactly what you're getting before a single line is written." },
    { num: "03", title: "Build & Innovate", desc: "Our developers bring the design to life with clean, optimised code — linking your ideas into the beauty of innovation." },
    { num: "04", title: "Launch & Support", desc: "We deploy, test, and monitor your project — then stay by your side with ongoing support and improvements." },
];

const WORK_PROJECTS = [
    { tag: "Full-Stack Development", title: "DevStudio Pro", result: "+240% Speed", weeks: "6 Weeks", stack: "React · Node", img: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=1100&q=90&auto=format&fit=crop&crop=top", featured: true, desc: "A complete SaaS platform engineered from the ground up — real-time analytics dashboards, multi-auth flows, REST API integrations, and a blazing-fast React frontend." },
    { tag: "E-Commerce", title: "LuxShop Store", result: "3x Conversion", weeks: "4 Weeks", img: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=88&auto=format&fit=crop", desc: "Custom cart, Paystack gateway, live inventory — mobile-first and conversion optimised." },
    { tag: "UI/UX Design", title: "DataViz Dashboard", result: "98% Satisfaction", weeks: "3 Weeks", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=88&auto=format&fit=crop", desc: "Complex data made beautiful — interactive charts, dark mode, and role-based access." },
    { tag: "Website Design", title: "Creative Agency", result: "5★ Review", weeks: "2 Weeks", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=88&auto=format&fit=crop", desc: "Award-worthy portfolio with GSAP animations, smooth scroll, and CMS integration." },
    { tag: "Landing Page", title: "LaunchPad Agency", result: "3x Leads", weeks: "1 Week", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=88&auto=format&fit=crop", desc: "High-converting launch page with A/B tested CTAs and cinematic video hero section." },
    { tag: "Brand + Web", title: "Luxe Identity", result: "+180% Brand", weeks: "5 Weeks", img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&q=88&auto=format&fit=crop", desc: "Full brand identity paired with a luxury website — logo, type system, motion design." },
];

const STORY_STEPS = [
    { icon: "💡", num: "01", title: "The Spark — Your Idea", desc: "Every innovation begins with a single idea. You come to us with a vision — raw, ambitious, full of possibility. We listen, ask the right questions, and understand your world.", side: "left" },
    { icon: "🎨", num: "02", title: "The Blueprint — Design", desc: "We translate your idea into wireframes, then high-fidelity designs that feel alive. Every colour, spacing, and detail is intentional — crafted to reflect your brand's soul.", side: "right" },
    { icon: "⚡", num: "03", title: "The Build — Code Meets Art", desc: "Our engineers write clean, scalable code that brings the design to life. Performance, accessibility, and beauty — none are sacrificed. This is where ideas become reality.", side: "left" },
    { icon: "🚀", num: "04", title: "The Launch — Going Live", desc: "We deploy, test, and optimise across every device and browser. Then we hand you the keys — your digital masterpiece, live for the world to experience.", side: "right" },
    { icon: "🌍", num: "05", title: "The Legacy — Grow & Evolve", desc: "Innovation never stops. We stay by your side — updating, improving, scaling. Your website grows with your business, and every version is better than the last.", side: "left" },
];

const PIN_PHRASES = [
    <>Every great website starts with <em style={{ color: "#9A6C10" }}>an idea.</em></>,
    <>We turn that idea into <em style={{ color: "#9A6C10" }}>a living experience.</em></>,
    <>Pixel by pixel. <em style={{ color: "#9A6C10" }}>Line by line.</em></>,
    <>Linking ideas into <em style={{ color: "#9A6C10" }}>the beauty of innovation.</em></>,
    <><em style={{ color: "#9A6C10" }}>OREA-LINK.</em> Where ideas meet innovation.</>,
];

const METRICS = [
    { icon: "🚀", count: 120, suffix: "+", label: "Projects Delivered" },
    { icon: "⭐", count: 98, suffix: "%", label: "Client Satisfaction" },
    { icon: "🌍", count: 12, suffix: "", label: "Countries Served" },
    { icon: "⚡", count: 6, suffix: " wks", label: "Avg. Delivery Time" },
];

const TESTIMONIALS = [
    { initials: "AO", name: "Adaeze Okonkwo", company: "CEO, LuxeBrand Nigeria", featured: false, text: "OREA-LINK completely transformed our online presence. The team delivered a stunning website in just 3 weeks — fast, clean, and exactly what we envisioned. Absolutely brilliant work!" },
    { initials: "KM", name: "Kofi Mensah", company: "Founder, ShopKofi Ghana", featured: false, text: "The booking process was seamless and the results were beyond expectations. Our e-commerce store now converts 3x better. OREA-LINK doesn't just build websites — they build businesses." },
    { initials: "SB", name: "Sarah Bello", company: "Director, TechBridge Lagos", featured: true, text: "I've worked with many developers but none come close to OREA-LINK. They understood my vision immediately and turned it into a premium, innovation-driven platform. Highly recommended!" },
    { initials: "EJ", name: "Emmanuel Johnson", company: "Marketing Lead, Finova Africa", featured: false, text: "From the first call to final delivery, everything was professional and elegant. Our landing page doubled our leads in the very first month. OREA-LINK truly links ideas into innovation." },
    { initials: "FA", name: "Fatima Al-Hassan", company: "CTO, DataPulse Solutions", featured: false, text: "Outstanding quality and communication throughout. They redesigned our dashboard UI and our users immediately noticed the difference. Professional, creative, and reliable." },
    { initials: "TA", name: "Tunde Adeyemi", company: "CEO, BuildRight Technologies", featured: false, text: "OREA-LINK built our full-stack platform from scratch in 6 weeks. The code is clean, the design is stunning, and the performance is incredible. This team is world-class." },
];

const SOCIAL_LINKS = [
    { label: "Instagram", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg> },
    { label: "LinkedIn", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg> },
    { label: "Twitter/X", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
    { label: "GitHub", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg> },
    { label: "WhatsApp", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg> },
    { label: "YouTube", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" /></svg> },
];

const SEARCH_DATA = [
    { title: "Website Design", desc: "Stunning responsive websites", section: "#services", tag: "Service" },
    { title: "Full-Stack Development", desc: "End-to-end web applications", section: "#services", tag: "Service" },
    { title: "E-Commerce Stores", desc: "High-converting online stores", section: "#services", tag: "Service" },
    { title: "Landing Pages", desc: "Conversion-focused pages", section: "#services", tag: "Service" },
    { title: "UI/UX Design", desc: "Human-centred design systems", section: "#services", tag: "Service" },
    { title: "Maintenance & Support", desc: "Ongoing care and updates", section: "#services", tag: "Service" },
    { title: "Book a Project", desc: "Start your booking now", section: "#booking", tag: "Action" },
    { title: "Our Work / Portfolio", desc: "See our past projects", section: "#work", tag: "Page" },
    { title: "Our Process", desc: "Discovery → Design → Build → Launch", section: "#process", tag: "Page" },
    { title: "Testimonials", desc: "What our clients say", section: "#testimonials", tag: "Page" },
    { title: "Pricing", desc: "From $299 to $3,000+", section: "#services", tag: "Info" },
    { title: "Innovation", desc: "Linking ideas into the beauty of innovation", section: "#home", tag: "About" },
];

const TYPEWRITER_PHRASES = [
    "Beautiful Innovation...", "Linking Ideas...", "Building Dreams...",
    "Creating Magic...", "Your Vision, Live."
];


function useScrollY() {
    const [y, setY] = useState(0);
    useEffect(() => {
        const onScroll = () => setY(window.scrollY);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return y;
}

function useInView(options = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setInView(true); obs.disconnect(); }
        }, { threshold: 0.1, ...options });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, []);
    return [ref, inView];
}

function use3DTilt(strength = 10) {
    const ref = useRef(null);
    const handleMove = useCallback((e) => {
        const el = ref.current; if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(700px) rotateX(${-y * strength}deg) rotateY(${x * strength}deg) translateZ(8px)`;
    }, [strength]);
    const handleLeave = useCallback(() => {
        if (ref.current) ref.current.style.transform = "";
    }, []);
    return { ref, onMouseMove: handleMove, onMouseLeave: handleLeave };
}

function useCounter(target, suffix = "", active = false) {
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (!active) return;
        let cur = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(timer); }
            setVal(cur);
        }, 25);
        return () => clearInterval(timer);
    }, [active, target]);
    return val + suffix;
}

function useTypewriter(phrases, startDelay = 500) {
    const [text, setText] = useState("");
    useEffect(() => {
        let pi = 0, ci = 0, deleting = false, timer;
        const tick = () => {
            const phrase = phrases[pi];
            if (!deleting) {
                setText(phrase.slice(0, ++ci));
                if (ci === phrase.length) { deleting = true; timer = setTimeout(tick, 1800); return; }
            } else {
                setText(phrase.slice(0, --ci));
                if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
            }
            timer = setTimeout(tick, deleting ? 45 : 75);
        };
        const init = setTimeout(tick, startDelay);
        return () => { clearTimeout(timer); clearTimeout(init); };
    }, []);
    return text;
}


function RevealDiv({ children, className = "", delay = 0, style = {} }) {
    const [ref, inView] = useInView();
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0) scale(1)" : "translateY(32px) scale(.97)",
                transition: `opacity .75s ${delay}s ease, transform .75s ${delay}s ease`,
                ...style,
            }}
        >
            {children}
        </div>
    );
}

function TiltCard({ children, className = "", style = {} }) {
    const { ref, onMouseMove, onMouseLeave } = use3DTilt(8);
    return (
        <div ref={ref} className={className} style={{ transformStyle: "preserve-3d", transition: "box-shadow .3s", ...style }}
            onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
            {children}
        </div>
    );
}

function MetricItem({ icon, count, suffix, label, active }) {
    const val = useCounter(count, suffix, active);
    return (
        <div style={S.metricItem}>
            <span style={{ fontSize: "1.5rem" }}>{icon}</span>
            <span style={S.metricNum}>{active ? val : "0" + suffix}</span>
            <span style={S.metricLabel}>{label}</span>
        </div>
    );
}


function Intro({ done }) {
    const [pct, setPct] = useState(0);
    useEffect(() => {
        let cur = 0;
        const timer = setInterval(() => {
            cur += Math.ceil(100 / 55);
            if (cur >= 100) { cur = 100; clearInterval(timer); }
            setPct(cur);
        }, 30);
        return () => clearInterval(timer);
    }, []);
    return (
        <div style={{ ...S.intro, animation: done ? "none" : undefined, opacity: done ? 0 : 1, pointerEvents: done ? "none" : "all", transition: "opacity .3s ease" }}>
            <div style={S.introGlow} />
            <div style={{ ...S.introLine, ...S.introLineTop }} />
            <div style={{ ...S.introLine, ...S.introLineBottom }} />
            {["tl", "tr", "bl", "br"].map(pos => <div key={pos} style={{ ...S.ornament, ...S[`orn_${pos}`] }} />)}
            <div style={S.logoWrap}>
                <p style={S.logoPre}>Web Development · Innovation Network</p>
                <h1 style={S.logoMain}>OREA-LINK</h1>
                <div style={S.logoDash} />
                <p style={S.logoSub}>Where Ideas Meet Innovation</p>
            </div>
            <div style={S.loaderWrap}>
                <div style={S.loaderTrack}>
                    <div style={{ ...S.loaderFill, width: pct + "%" }} />
                </div>
                <span style={S.loaderPct}>{pct}%</span>
            </div>
        </div>
    );
}

function Nav({ scrollY }) {
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState("");
    const inputRef = useRef(null);
    const shrunk = scrollY > 60;

    const results = query.trim()
        ? SEARCH_DATA.filter(d =>
            d.title.toLowerCase().includes(query.toLowerCase()) ||
            d.desc.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 6)
        : [];

    useEffect(() => {
        if (searchOpen && inputRef.current) inputRef.current.focus();
    }, [searchOpen]);

    useEffect(() => {
        const handler = (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); } };
        document.addEventListener("keydown", handler);
        return () => document.removeEventListener("keydown", handler);
    }, []);

    return (
        <nav style={{ ...S.nav, padding: shrunk ? ".7rem clamp(1.5rem,5vw,4rem)" : "1.2rem clamp(1.5rem,5vw,4rem)", boxShadow: shrunk ? "0 4px 24px rgba(100,70,10,.08)" : "none" }}>
            <div style={S.navLogo}>OREA<span style={{ color: "#B8860B" }}>-</span>LINK</div>
            <ul style={S.navLinks}>
                {["services", "process", "work", "booking"].map(id => (
                    <li key={id}>
                        <a href={`#${id}`} style={S.navLink}
                            className={id === "booking" ? "nav-cta" : ""}
                            onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }}>
                            {id === "booking" ? "Book Now" : id.charAt(0).toUpperCase() + id.slice(1).replace("work", "Our Work")}
                        </a>
                    </li>
                ))}
            </ul>
            <div style={{ position: "relative" }}>
                <button style={S.searchTrigger} onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                </button>
                {searchOpen && (
                    <div style={S.searchBox}>
                        <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)}
                            placeholder="Search services, projects…" style={S.searchInput}
                            onKeyDown={e => e.key === "Escape" && setSearchOpen(false)} />
                        <button style={S.searchClear} onClick={() => { setQuery(""); inputRef.current?.focus(); }}>✕</button>
                    </div>
                )}
                {searchOpen && results.length > 0 && (
                    <div style={S.searchResults}>
                        {results.map((r, i) => (
                            <a key={i} href={r.section} style={S.searchResultItem}
                                onClick={(e) => { e.preventDefault(); setSearchOpen(false); setQuery(""); document.querySelector(r.section)?.scrollIntoView({ behavior: "smooth" }); }}>
                                <span style={{ ...S.srTag, ...(S[`srTag_${r.tag.toLowerCase()}`] || {}) }}>{r.tag}</span>
                                <span style={S.srTitle}>{r.title}</span>
                                <span style={S.srDesc}>{r.desc}</span>
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}

function Hero() {
    const canvasRef = useRef(null);
    const heroRef = useRef(null);
    const glowRef = useRef(null);
    const typed = useTypewriter(TYPEWRITER_PHRASES, 5500);
    const [innovLetters, setInnovLetters] = useState([]);

    useEffect(() => {
        const word = "Innovation";
        const timers = word.split("").map((ch, i) =>
            setTimeout(() => setInnovLetters(prev => [...prev, ch]), 5200 + i * 70)
        );
        return () => timers.forEach(clearTimeout);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current; if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let animId, particles = [];
        const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
        resize();
        window.addEventListener("resize", resize, { passive: true });
        const makeParticle = () => ({
            x: Math.random() * canvas.width, y: Math.random() * canvas.height,
            r: Math.random() * 1.5 + 0.3, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
            a: Math.random() * .5 + .1
        });
        for (let i = 0; i < 60; i++) particles.push(makeParticle());
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) Object.assign(p, makeParticle());
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(154,108,16,${p.a})`; ctx.fill();
            });
            for (let i = 0; i < particles.length; i++) for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < 100) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = `rgba(154,108,16,${.12 * (1 - d / 100)})`; ctx.lineWidth = .5; ctx.stroke(); }
            }
            animId = requestAnimationFrame(draw);
        };
        draw();
        return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
    }, []);

    const handleMouseMove = (e) => {
        if (!heroRef.current || !glowRef.current) return;
        const r = heroRef.current.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - .5) * 2;
        const y = ((e.clientY - r.top) / r.height - .5) * 2;
        glowRef.current.style.transform = `translate(${x * 25}px, ${y * 18}px)`;
    };

    return (
        <section id="home" ref={heroRef} style={S.hero} onMouseMove={handleMouseMove} onMouseLeave={() => { if (glowRef.current) glowRef.current.style.transform = ""; }}>
            <div style={S.heroBgGrid} />
            <canvas ref={canvasRef} style={S.heroCanvas} />
            <div style={S.heroRings}>
                {[1, 2, 3].map(n => <div key={n} style={{ ...S.hring, ...S[`hring${n}`] }} />)}
            </div>
            <div ref={glowRef} style={S.heroGlow} />

            <div style={S.heroContent}>
                <p style={S.heroEyebrow}><span style={S.pulseDot} /> Currently Accepting New Projects</p>
                <h1 style={S.heroH1}>
                    Linking Ideas Into<br />
                    <em style={{ fontStyle: "italic", color: "rgba(28,18,8,.45)" }}>The Beauty of</em><br />
                    <span style={S.gradientText}>
                        {innovLetters.map((ch, i) => <span key={i} style={{ display: "inline-block" }}>{ch}</span>)}
                        {innovLetters.length < 10 && <span style={{ display: "inline-block", opacity: .3 }}>{"Innovation".slice(innovLetters.length)}</span>}
                    </span>
                </h1>
                <p style={S.heroBody}>We design and build premium web experiences that transform your vision into digital masterpieces. Every line of code, a brushstroke of innovation.</p>
                <div style={S.heroActions}>
                    <a href="#booking" style={S.btnPrimary} onClick={e => { e.preventDefault(); document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }) }}>
                        <span style={{ position: "relative", zIndex: 1 }}>Book a Project</span>
                    </a>
                    <a href="#work" style={S.btnGhost} onClick={e => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }) }}>View Our Work</a>
                </div>
                <div style={S.heroStats}>
                    {[["120+", "Projects Delivered"], ["98%", "Client Satisfaction"], ["5★", "Average Rating"]].map(([v, l], i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                            {i > 0 && <div style={{ width: 1, height: 40, background: "rgba(154,108,16,.18)" }} />}
                            <div style={{ display: "flex", flexDirection: "column", gap: ".2rem" }}>
                                <strong style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 400, color: "#9A6C10", lineHeight: 1 }}>{v}</strong>
                                <span style={{ fontSize: ".58rem", letterSpacing: ".2em", color: "rgba(28,18,8,.55)", textTransform: "uppercase" }}>{l}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={S.heroVisual}>
                <div style={S.innoOrbWrap}>
                    <div style={S.innoOrb}>
                        <div style={S.innoOrbText}>
                            <span style={S.innoOrbLabel}>OREA-LINK</span>
                            <span style={S.innoOrbSub}>Innovation</span>
                        </div>
                        {[S.innoRing1, S.innoRing2, S.innoRing3].map((rs, i) => <div key={i} style={rs} />)}
                    </div>
                    {[
                        <svg key="c" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
                        <svg key="l" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>,
                        <svg key="g" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /></svg>,
                        <svg key="b" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
                    ].map((icon, i) => (
                        <div key={i} style={{ ...S.orbit, ...S[`orbit${i + 1}`] }}>
                            <div style={S.orbitNode}>{icon}</div>
                        </div>
                    ))}
                </div>
                <div style={S.codeCard}>
                    <div style={S.codeBar}>
                        {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c, display: "inline-block" }} />)}
                        <p style={{ fontSize: ".62rem", color: "rgba(250,247,240,.4)", letterSpacing: ".1em", marginLeft: ".5rem" }}>orea-link.js</p>
                    </div>
                    <div style={S.codeBody}>
                        <p><span style={{ color: "#c792ea" }}>const</span> <span style={{ color: "#E8C97A" }}>idea</span> = <span style={{ color: "#c3e88d" }}>"your vision"</span>;</p>
                        <p><span style={{ color: "#c792ea" }}>const</span> <span style={{ color: "#E8C97A" }}>result</span> = <span style={{ color: "#82aaff" }}>oreaLink</span>.<span style={{ color: "#E8C97A" }}>build</span>{"({"}</p>
                        <p>&nbsp;&nbsp;innovation: <span style={{ color: "#82aaff" }}>true</span>,</p>
                        <p>{"});"}</p>
                        <p style={{ color: "#c3e88d" }}>▓ <span>{typed}</span><span style={{ animation: "blink .7s step-end infinite", color: "#9A6C10" }}>|</span></p>
                    </div>
                </div>
                {[["⚡ Fast Delivery", S.b1], ["🔗 SEO Optimised", S.b2], ["🎨 Custom Design", S.b3]].map(([text, st], i) => (
                    <div key={i} style={{ ...S.floatingBadge, ...st }}>{text}</div>
                ))}
            </div>
        </section>
    );
}

function Services() {
    return (
        <section id="services" style={S.section}>
            <div style={S.sectionLabel}>What We Build</div>
            <h2 style={S.sectionH2}>Our <span style={S.gradientText}>Services</span></h2>
            <p style={S.sectionSub}>Every project is a new link between your idea and the world.</p>
            <div style={S.servicesGrid}>
                {SERVICES.map((svc, i) => (
                    <RevealDiv key={i} delay={i * 0.08} style={{ position: "relative", background: svc.featured ? "linear-gradient(135deg,rgba(154,108,16,.07),rgba(201,168,76,.04))" : "var(--bg-card,#fff)", border: svc.featured ? "1px solid rgba(154,108,16,.35)" : "1px solid rgba(154,108,16,.18)", padding: "2.5rem 2rem", cursor: "default", transition: "background .3s, box-shadow .3s" }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#FBF8F3"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(154,108,16,.12)" }}
                        onMouseLeave={e => { e.currentTarget.style.background = svc.featured ? "linear-gradient(135deg,rgba(154,108,16,.07),rgba(201,168,76,.04))" : "#fff"; e.currentTarget.style.boxShadow = "none" }}>
                        {svc.featured && <div style={S.serviceBadge}>Most Popular</div>}
                        <div style={S.serviceIcon}>{svc.icon}</div>
                        <h3 style={S.serviceTitle}>{svc.title}</h3>
                        <p style={S.serviceDesc}>{svc.desc}</p>
                        <div style={S.serviceTag}>{svc.price}</div>
                    </RevealDiv>
                ))}
            </div>
        </section>
    );
}

function Process() {
    return (
        <section id="process" style={{ ...S.section, borderTop: "1px solid rgba(154,108,16,.18)" }}>
            <div style={S.sectionLabel}>How It Works</div>
            <h2 style={S.sectionH2}>From <span style={S.gradientText}>Idea to Launch</span></h2>
            <div style={S.processSteps}>
                {PROCESS_STEPS.map((step, i) => (
                    <RevealDiv key={i} delay={i * 0.12} style={{ flex: 1, minWidth: 200, display: "flex", flexDirection: "column", gap: "1rem", padding: "2rem", border: "1px solid rgba(154,108,16,.18)", background: "#F8F4EE", transition: "background .3s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "#F2EDE4"}
                        onMouseLeave={e => e.currentTarget.style.background = "#F8F4EE"}>
                        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "3rem", fontWeight: 300, color: "rgba(154,108,16,.2)", lineHeight: 1 }}>{step.num}</div>
                        <div>
                            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.2rem", fontWeight: 400, letterSpacing: ".06em", color: "#9A6C10", marginBottom: ".6rem" }}>{step.title}</h3>
                            <p style={{ fontSize: ".73rem", color: "rgba(28,18,8,.55)", lineHeight: 1.8, fontWeight: 200 }}>{step.desc}</p>
                        </div>
                    </RevealDiv>
                ))}
            </div>
        </section>
    );
}

function OurWork() {
    const featured = WORK_PROJECTS[0];
    const grid = WORK_PROJECTS.slice(1, 4);
    const wide = WORK_PROJECTS.slice(4, 6);
    return (
        <section id="work" style={{ ...S.section, borderTop: "1px solid rgba(154,108,16,.18)", maxWidth: "100%", padding: "clamp(5rem,10vw,8rem) clamp(1.5rem,6vw,5rem)" }}>
            <div style={S.sectionLabel}>Portfolio Showcase</div>
            <h2 style={S.sectionH2}>Innovation <span style={S.gradientText}>In Action</span></h2>
            <p style={S.sectionSub}>Real projects. Real results. Every pixel crafted with purpose.</p>
            <RevealDiv style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", border: "1px solid rgba(154,108,16,.18)", overflow: "hidden", marginBottom: 2 }}>
                <div style={{ position: "relative", overflow: "hidden", minHeight: 380 }}>
                    <img src={featured.img} alt={featured.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block", transition: "transform .7s ease" }}
                        onMouseEnter={e => e.target.style.transform = "scale(1.04)"} onMouseLeave={e => e.target.style.transform = ""} />
                    <div style={{ position: "absolute", top: "1.2rem", left: "1.2rem", background: "#9A6C10", color: "#fff", fontSize: ".52rem", letterSpacing: ".3em", textTransform: "uppercase", fontWeight: 700, padding: ".38rem 1rem" }}>✦ Featured Project</div>
                </div>
                <div style={{ padding: "2.8rem 2.4rem", display: "flex", flexDirection: "column", justifyContent: "center", gap: ".5rem", background: "#fff", borderLeft: "1px solid rgba(154,108,16,.18)" }}>
                    <span style={S.workTagPill}>{featured.tag}</span>
                    <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "clamp(1.5rem,3vw,2.1rem)", letterSpacing: ".06em", color: "#120D04", lineHeight: 1.1, marginBottom: ".5rem" }}>{featured.title}</h3>
                    <p style={{ fontSize: ".74rem", color: "rgba(28,18,8,.55)", lineHeight: 1.9, fontWeight: 200, marginBottom: "1.4rem" }}>{featured.desc}</p>
                    <div style={{ display: "flex", border: "1px solid rgba(154,108,16,.18)", marginBottom: "1.8rem" }}>
                        {[["Timeline", featured.weeks], ["Stack", featured.stack], ["Result", featured.result]].map(([k, v], i) => (
                            <div key={i} style={{ flex: 1, padding: ".8rem 1rem", borderRight: i < 2 ? "1px solid rgba(154,108,16,.18)" : "none" }}>
                                <span style={{ fontSize: ".5rem", letterSpacing: ".22em", textTransform: "uppercase", color: "#9A6C10", display: "block", marginBottom: ".2rem" }}>{k}</span>
                                <strong style={{ fontSize: ".7rem", color: "#120D04", fontWeight: 600 }}>{v}</strong>
                            </div>
                        ))}
                    </div>
                    <a href="#booking" style={{ ...S.btnPrimary, width: "fit-content" }} onClick={e => { e.preventDefault(); document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }) }}>
                        <span style={{ position: "relative", zIndex: 1 }}>Start Similar Project</span>
                    </a>
                </div>
            </RevealDiv>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2, background: "rgba(154,108,16,.18)", border: "1px solid rgba(154,108,16,.18)", borderTop: "none", marginBottom: 2 }}>
                {grid.map((p, i) => <WorkCard key={i} project={p} delay={i * .08} />)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 2, background: "rgba(154,108,16,.18)", border: "1px solid rgba(154,108,16,.18)", borderTop: "none", marginBottom: 2 }}>
                {wide.map((p, i) => <WorkCard key={i} project={p} delay={i * .1} tall />)}
            </div>
            <RevealDiv style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "2rem", padding: "2.4rem 2.8rem", background: "#F2EDE4", border: "1px solid rgba(154,108,16,.18)", borderTop: "none", flexWrap: "wrap" }}>
                <div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "clamp(1rem,2.5vw,1.45rem)", letterSpacing: ".06em", color: "#120D04", marginBottom: ".3rem" }}>Ready to be our next success story?</h3>
                    <p style={{ fontSize: ".7rem", color: "rgba(28,18,8,.55)", fontStyle: "italic", fontFamily: "'Cormorant Garamond',serif" }}>Linking your idea into the beauty of innovation — starting today.</p>
                </div>
                <a href="#booking" style={S.btnPrimary} onClick={e => { e.preventDefault(); document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }) }}>
                    <span style={{ position: "relative", zIndex: 1 }}>Book Your Project</span>
                </a>
            </RevealDiv>
        </section>
    );
}

function WorkCard({ project: p, delay, tall }) {
    const [hovered, setHovered] = useState(false);
    return (
        <RevealDiv delay={delay} style={{ background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden", transition: "background .3s" }}
            onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
            <div style={{ position: "relative", overflow: "hidden", aspectRatio: tall ? "16/9" : "4/3" }}>
                <img src={p.img} alt={p.title} loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .55s ease, filter .4s", transform: hovered ? "scale(1.06)" : "scale(1)", filter: hovered ? "brightness(1) saturate(1.1)" : "brightness(.88) saturate(1.04)" }} />
                <span style={{ position: "absolute", top: ".85rem", left: ".85rem", fontSize: ".5rem", letterSpacing: ".28em", textTransform: "uppercase", fontWeight: 700, color: "#fff", background: "rgba(0,0,0,.55)", backdropFilter: "blur(6px)", padding: ".28rem .75rem", border: "1px solid rgba(255,255,255,.12)" }}>{p.tag}</span>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,.75) 0%, transparent 60%)", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "1.2rem", opacity: hovered ? 1 : 0, transition: "opacity .35s ease" }}>
                    <a href="#booking" style={{ fontSize: ".56rem", letterSpacing: ".28em", textTransform: "uppercase", fontWeight: 700, color: "#1C1208", background: "#9A6C10", padding: ".55rem 1.3rem", textDecoration: "none" }}
                        onClick={e => { e.preventDefault(); document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }) }}>Book This Style</a>
                </div>
            </div>
            <div style={{ padding: "1.3rem 1.4rem 1.5rem", borderTop: "1px solid rgba(154,108,16,.18)", display: "flex", flexDirection: "column", gap: ".45rem" }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "1.05rem", letterSpacing: ".05em", color: "#120D04" }}>{p.title}</h4>
                <p style={{ fontSize: ".68rem", color: "rgba(28,18,8,.55)", lineHeight: 1.75, fontWeight: 200 }}>{p.desc}</p>
                <div style={{ display: "flex", gap: ".8rem", paddingTop: ".65rem", borderTop: "1px solid rgba(154,108,16,.18)", flexWrap: "wrap" }}>
                    <span style={{ fontSize: ".56rem", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 500, color: "#5aab52" }}>▲ {p.result}</span>
                    <span style={{ fontSize: ".56rem", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 500, color: "#9A6C10" }}>📅 {p.weeks}</span>
                </div>
            </div>
        </RevealDiv>
    );
}

function Story() {
    const [lineH, setLineH] = useState(0);
    const stepsRef = useRef(null);
    useEffect(() => {
        const update = () => {
            if (!stepsRef.current) return;
            const rect = stepsRef.current.getBoundingClientRect();
            const total = stepsRef.current.offsetHeight;
            const done = Math.max(0, -rect.top + window.innerHeight * .5);
            setLineH(Math.min(100, (done / total) * 100));
        };
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    return (
        <section id="story" style={{ maxWidth: "100%", padding: "clamp(5rem,10vw,8rem) 0", background: "linear-gradient(180deg,#F8F4EE 0%,#F2EDE4 50%,#F8F4EE 100%)", borderTop: "1px solid rgba(154,108,16,.18)", overflow: "hidden", position: "relative" }}>
            <div style={{ padding: "0 clamp(1.5rem,6vw,5rem)", maxWidth: 1200, margin: "0 auto" }}>
                <div style={S.sectionLabel}>Our Story</div>
                <h2 style={S.sectionH2}>The <span style={S.gradientText}>Journey</span> of Innovation</h2>
                <p style={S.sectionSub}>Every great website starts with a conversation. Here's how we turn your idea into a living, breathing digital experience.</p>
            </div>
            <div style={{ position: "relative", maxWidth: 900, margin: "3rem auto 0", padding: "0 clamp(1.5rem,6vw,5rem)" }}>
                <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom,transparent,rgba(154,108,16,.18),#9A6C10,rgba(154,108,16,.18),transparent)", transform: "translateX(-50%)", pointerEvents: "none" }}>
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: lineH + "%", background: "linear-gradient(to bottom,#5C3D00,#9A6C10)", transition: "height .1s linear", boxShadow: "0 0 8px rgba(154,108,16,.4)" }} />
                </div>
                <div ref={stepsRef}>
                    {STORY_STEPS.map((step, i) => {
                        const isLeft = step.side === "left";
                        const tilt = use3DTilt(8);
                        return (
                            <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 60px 1fr", minHeight: 160, padding: "2rem 0" }}>
                                {isLeft ? (
                                    <>
                                        <RevealDiv delay={i * .12}>
                                            <div ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}
                                                style={{ background: "#fff", border: "1px solid rgba(154,108,16,.18)", padding: "1.6rem 1.8rem", position: "relative", overflow: "hidden", transition: "border-color .3s, box-shadow .3s" }}>
                                                <span style={{ fontSize: "1.4rem", display: "block", marginBottom: ".7rem" }}>{step.icon}</span>
                                                <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "1.1rem", letterSpacing: ".06em", color: "#120D04", marginBottom: ".4rem" }}>{step.title}</h4>
                                                <p style={{ fontSize: ".72rem", color: "rgba(28,18,8,.55)", lineHeight: 1.8, fontWeight: 200 }}>{step.desc}</p>
                                            </div>
                                        </RevealDiv>
                                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "1.5rem", position: "relative", zIndex: 2 }}>
                                            <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#9A6C10", border: "2px solid #9A6C10", boxShadow: "0 0 0 6px rgba(154,108,16,.15)" }} />
                                            <span style={{ fontSize: ".5rem", letterSpacing: ".2em", color: "rgba(28,18,8,.3)", marginTop: ".4rem" }}>{step.num}</span>
                                        </div>
                                        <div />
                                    </>
                                ) : (
                                    <>
                                        <div />
                                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "1.5rem", position: "relative", zIndex: 2 }}>
                                            <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#9A6C10", border: "2px solid #9A6C10", boxShadow: "0 0 0 6px rgba(154,108,16,.15)" }} />
                                            <span style={{ fontSize: ".5rem", letterSpacing: ".2em", color: "rgba(28,18,8,.3)", marginTop: ".4rem" }}>{step.num}</span>
                                        </div>
                                        <RevealDiv delay={i * .12}>
                                            <div ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}
                                                style={{ background: "#fff", border: "1px solid rgba(154,108,16,.18)", padding: "1.6rem 1.8rem", position: "relative", overflow: "hidden", transition: "border-color .3s, box-shadow .3s" }}>
                                                <span style={{ fontSize: "1.4rem", display: "block", marginBottom: ".7rem" }}>{step.icon}</span>
                                                <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "1.1rem", letterSpacing: ".06em", color: "#120D04", marginBottom: ".4rem" }}>{step.title}</h4>
                                                <p style={{ fontSize: ".72rem", color: "rgba(28,18,8,.55)", lineHeight: 1.8, fontWeight: 200 }}>{step.desc}</p>
                                            </div>
                                        </RevealDiv>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function ScrollPin() {
    const [active, setActive] = useState(0);
    const pinRef = useRef(null);
    useEffect(() => {
        const update = () => {
            if (!pinRef.current) return;
            const rect = pinRef.current.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, -rect.top / (pinRef.current.offsetHeight - window.innerHeight)));
            setActive(Math.min(PIN_PHRASES.length - 1, Math.floor(progress * PIN_PHRASES.length)));
        };
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    return (
        <div ref={pinRef} style={{ position: "relative", minHeight: "300vh" }}>
            <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%,rgba(154,108,16,.07) 0%,transparent 65%)", animation: "orbPulse 4s ease-in-out infinite" }} />
                <div style={{ textAlign: "center", maxWidth: 700, padding: "2rem", position: "relative", zIndex: 2, height: 160 }}>
                    {PIN_PHRASES.map((phrase, i) => (
                        <p key={i} style={{
                            fontFamily: "'Cormorant Garamond',serif", fontWeight: 300,
                            fontSize: "clamp(1.8rem,4vw,3.5rem)", letterSpacing: ".06em", lineHeight: 1.3,
                            position: "absolute", left: "50%", top: "50%", width: "100%", padding: "0 2rem",
                            transform: i === active
                                ? "translate(-50%,-50%) scale(1)"
                                : i < active
                                    ? "translate(-50%,-70%) scale(.93)"
                                    : "translate(-50%,-30%) scale(.97)",
                            opacity: i === active ? 1 : i < active ? 0.06 : 0.12,
                            transition: "opacity .6s ease, transform .6s ease",
                            color: "#1C1208", pointerEvents: "none",
                        }}>{phrase}</p>
                    ))}
                </div>
            </div>
        </div>
    );
}

function Metrics() {
    const [ref, inView] = useInView();
    return (
        <section ref={ref} style={{ maxWidth: "100%", padding: "5rem clamp(1.5rem,6vw,5rem)", background: "#F2EDE4", borderTop: "1px solid rgba(154,108,16,.18)", borderBottom: "1px solid rgba(154,108,16,.18)", position: "relative", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(154,108,16,.18)", border: "1px solid rgba(154,108,16,.18)", maxWidth: 1000, margin: "0 auto" }}>
                {METRICS.map((m, i) => (
                    <RevealDiv key={i} delay={i * .1} style={S.metricItem}>
                        <MetricItem {...m} active={inView} />
                    </RevealDiv>
                ))}
            </div>
        </section>
    );
}

function Testimonials() {
    const [current, setCurrent] = useState(0);
    const trackRef = useRef(null);
    const total = TESTIMONIALS.length;
    const startXRef = useRef(0);

    const goTo = useCallback((idx) => {
        setCurrent(((idx % total) + total) % total);
    }, [total]);

    useEffect(() => {
        const timer = setInterval(() => goTo(current + 1), 4000);
        return () => clearInterval(timer);
    }, [current, goTo]);

    useEffect(() => {
        if (!trackRef.current) return;
        const cardW = trackRef.current.children[0]?.offsetWidth + 24 || 444;
        trackRef.current.style.transform = `translateX(-${current * cardW}px)`;
    }, [current]);

    return (
        <section id="testimonials" style={{ borderTop: "1px solid rgba(154,108,16,.18)", padding: "clamp(5rem,10vw,8rem) 0", overflow: "hidden" }}>
            <div style={{ padding: "0 clamp(1.5rem,6vw,5rem)", maxWidth: 1200, margin: "0 auto" }}>
                <div style={S.sectionLabel}>Client Love</div>
                <h2 style={S.sectionH2}>What Our <span style={S.gradientText}>Clients Say</span></h2>
                <p style={S.sectionSub}>Real words from real clients — people who trusted us to link their ideas into innovation.</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0 clamp(1rem,4vw,3rem)" }}>
                <button onClick={() => goTo(current - 1)} style={S.testiArrow} aria-label="Previous">‹</button>
                <div style={{ flex: 1, overflow: "hidden", cursor: "grab" }}
                    onMouseDown={e => { startXRef.current = e.clientX; }}
                    onMouseUp={e => { const d = startXRef.current - e.clientX; if (Math.abs(d) > 50) goTo(d > 0 ? current + 1 : current - 1); }}
                    onTouchStart={e => { startXRef.current = e.touches[0].clientX; }}
                    onTouchEnd={e => { const d = startXRef.current - e.changedTouches[0].clientX; if (Math.abs(d) > 40) goTo(d > 0 ? current + 1 : current - 1); }}>
                    <div ref={trackRef} style={{ display: "flex", gap: "1.5rem", transition: "transform .45s cubic-bezier(.4,0,.2,1)", padding: "1rem .2rem 1.5rem", userSelect: "none" }}>
                        {TESTIMONIALS.map((t, i) => (
                            <div key={i} style={{ flex: "0 0 clamp(280px,38vw,420px)", background: t.featured ? "linear-gradient(135deg,rgba(154,108,16,.05),rgba(201,168,76,.03))" : "#fff", border: t.featured ? "1px solid #9A6C10" : "1px solid rgba(154,108,16,.18)", padding: "2rem 1.8rem", display: "flex", flexDirection: "column", gap: "1rem", transition: "transform .3s, box-shadow .3s" }}
                                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(154,108,16,.1)" }}
                                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "" }}>
                                <div style={{ color: "#9A6C10", fontSize: "1rem", letterSpacing: ".15rem" }}>★★★★★</div>
                                <p style={{ fontSize: ".78rem", color: "rgba(28,18,8,.55)", lineHeight: 1.85, fontWeight: 200, fontStyle: "italic", flex: 1 }}>
                                    <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "3rem", color: "#9A6C10", opacity: .25, lineHeight: 0, verticalAlign: "-1.2rem", marginRight: ".2rem" }}>"</span>
                                    {t.text}
                                </p>
                                <div style={{ display: "flex", alignItems: "center", gap: ".8rem", paddingTop: "1rem", borderTop: "1px solid rgba(154,108,16,.18)" }}>
                                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#5C3D00,#9A6C10)", color: "#fff", fontSize: ".62rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{t.initials}</div>
                                    <div style={{ flex: 1 }}>
                                        <strong style={{ display: "block", fontSize: ".75rem", fontWeight: 600, color: "#120D04", marginBottom: ".15rem" }}>{t.name}</strong>
                                        <span style={{ fontSize: ".62rem", color: "rgba(28,18,8,.55)", fontWeight: 200 }}>{t.company}</span>
                                    </div>
                                    <span style={{ fontSize: ".52rem", letterSpacing: ".15em", textTransform: "uppercase", color: "#9A6C10" }}>✦ Verified</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <button onClick={() => goTo(current + 1)} style={S.testiArrow} aria-label="Next">›</button>
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: ".5rem", marginTop: "1.5rem" }}>
                {TESTIMONIALS.map((_, i) => (
                    <button key={i} onClick={() => goTo(i)} aria-label={`Review ${i + 1}`}
                        style={{ border: "none", cursor: "pointer", background: i === current ? "#9A6C10" : "rgba(154,108,16,.3)", borderRadius: i === current ? 4 : "50%", width: i === current ? 24 : 8, height: 8, transition: "all .3s" }} />
                ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(154,108,16,.18)", background: "#F2EDE4", maxWidth: 600, margin: "2.5rem auto 0" }}>
                {[["5.0", "Average Rating", "★★★★★"], ["120+", "Happy Clients", ""], ["98%", "Would Recommend", ""]].map(([n, l, s], i) => (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: ".25rem", padding: "1.5rem 1rem", borderRight: i < 2 ? "1px solid rgba(154,108,16,.18)" : "none" }}>
                        <strong style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", fontWeight: 400, color: "#9A6C10", lineHeight: 1 }}>{n}</strong>
                        <span style={{ fontSize: ".58rem", letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(28,18,8,.55)", fontWeight: 200 }}>{l}</span>
                        {s && <span style={{ color: "#9A6C10", fontSize: ".85rem", letterSpacing: ".1rem" }}>{s}</span>}
                    </div>
                ))}
            </div>
        </section>
    );
}

function Booking() {
    const [form, setForm] = useState({ name: "", email: "", service: "", budget: "", message: "" });
    const [showModal, setShowModal] = useState(false);
    const [method, setMethod] = useState("card");
    const [step, setStep] = useState(1);
    const [sent, setSent] = useState(false);

    const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    const handleSubmit = () => {
        if (!form.name || !form.email || !form.service || !form.budget || !form.message) {
            alert("Please fill in all fields."); return;
        }
        setStep(1); setSent(false); setShowModal(true);
    };

    return (
        <section id="booking" style={{ maxWidth: "100%", padding: "clamp(5rem,10vw,8rem) clamp(1.5rem,6vw,5rem)", background: "linear-gradient(135deg,#EDE6DA,#F2EDE4)", borderTop: "1px solid rgba(154,108,16,.18)", borderBottom: "1px solid rgba(154,108,16,.18)", position: "relative", overflow: "hidden" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={S.sectionLabel}>Get Started</div>
                <h2 style={S.sectionH2}>Book Your <span style={S.gradientText}>Project</span></h2>
                <p style={S.sectionSub}>Ready to link your idea into innovation? Fill in the form and we'll be in touch within 24 hours.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "4rem", alignItems: "start" }}>
                    <div>
                        <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", fontWeight: 400, letterSpacing: ".06em", color: "#9A6C10", marginBottom: "1.8rem" }}>Why Choose OREA-LINK?</h3>
                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1rem" }}>
                            {["Free initial consultation", "Transparent pricing — no hidden fees", "Dedicated project manager", "On-time delivery guaranteed", "30-day post-launch support included", "Full ownership of your code & assets"].map((perk, i) => (
                                <li key={i} style={{ display: "flex", alignItems: "center", gap: ".8rem", fontSize: ".75rem", color: "rgba(28,18,8,.55)", fontWeight: 200, letterSpacing: ".04em" }}>
                                    <span style={{ color: "#9A6C10" }}>✦</span> {perk}
                                </li>
                            ))}
                        </ul>
                        <div style={{ marginTop: "2.5rem", display: "flex", flexDirection: "column", gap: ".6rem" }}>
                            <div style={{ width: 50, height: 1, background: "linear-gradient(90deg,#9A6C10,transparent)" }} />
                            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: "1rem", color: "#9A6C10", letterSpacing: ".06em" }}>"Where Ideas Meet Innovation"</p>
                            <div style={{ width: 50, height: 1, background: "linear-gradient(90deg,#9A6C10,transparent)" }} />
                        </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
                            {[["name", "Full Name", "John Doe", "text"], ["email", "Email Address", "john@example.com", "email"]].map(([name, label, ph, type]) => (
                                <div key={name} style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
                                    <label style={S.formLabel}>{label}</label>
                                    <input name={name} type={type} placeholder={ph} value={form[name]} onChange={handleChange} style={S.formInput} />
                                </div>
                            ))}
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
                                <label style={S.formLabel}>Service Needed</label>
                                <select name="service" value={form.service} onChange={handleChange} style={S.formInput} id="serviceSelect">
                                    <option value="">Select a service...</option>
                                    {SERVICES.map(s => <option key={s.title}>{s.title}</option>)}
                                </select>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
                                <label style={S.formLabel}>Budget Range</label>
                                <select name="budget" value={form.budget} onChange={handleChange} style={S.formInput} id="budgetSelect">
                                    <option value="">Select budget...</option>
                                    {["$299 – $500", "$500 – $1,000", "$1,000 – $3,000", "$3,000+"].map(b => <option key={b}>{b}</option>)}
                                </select>
                            </div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
                            <label style={S.formLabel}>Tell Us About Your Project</label>
                            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Describe your idea, goals, and any specific requirements..." style={{ ...S.formInput, minHeight: 130, resize: "vertical" }} />
                        </div>
                        <button onClick={handleSubmit} aria-label="Send booking request" style={{ ...S.btnSubmit }}>
                            <span>Send Booking Request</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </button>
                        <p style={{ fontSize: ".6rem", letterSpacing: ".1em", color: "rgba(28,18,8,.3)", textAlign: "center", fontWeight: 200 }}>✦ We respond within 24 hours · No commitment required</p>
                    </div>
                </div>
            </div>
            {showModal && <PaymentModal form={form} method={method} setMethod={setMethod} step={step} setStep={setStep} sent={sent} setSent={setSent} onClose={() => setShowModal(false)} />}
        </section>
    );
}

function PaymentModal({ form, method, setMethod, step, setStep, sent, setSent, onClose }) {
    const METHODS = [
        { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, Verve" },
        { id: "paypal", label: "PayPal", sub: "Pay via your PayPal account" },
        { id: "bank", label: "Bank Transfer", sub: "Direct wire / USSD transfer" },
    ];
    const BANK_DETAILS = [["Bank Name", "OREA-LINK Bank"], ["Account Name", "OREA-LINK Ltd"], ["Account Number", "0123456789"], ["Sort Code", "00-00-00"], ["Reference", "OL-" + Date.now().toString().slice(-6)]];

    const handleConfirm = async () => {
        if (method === "bank") { setSent(true); setStep(4); return; }
        if (typeof window !== "undefined" && window.PaystackPop) {
            const handler = window.PaystackPop.setup({
                key: "pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
                email: form.email, amount: 29900 * 100, currency: "NGN",
                ref: "OL-" + Date.now(),
                callback: () => { setSent(true); setStep(4); },
                onClose: () => { },
            });
            handler.openIframe();
        } else {
            setSent(true); setStep(4);
        }
    };

    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 900, background: "rgba(0,0,0,.65)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
            onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
            <div style={{ width: "100%", maxWidth: 540, maxHeight: "90vh", overflowY: "auto", background: "#FFFFFF", border: "1px solid rgba(154,108,16,.35)", boxShadow: "0 40px 100px rgba(0,0,0,.2)", animation: "modalIn .35s ease" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "1.6rem 1.8rem 1.2rem", borderBottom: "1px solid rgba(154,108,16,.18)", background: "#F2EDE4" }}>
                    <div>
                        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", letterSpacing: ".2em", color: "#9A6C10" }}>OREA<span style={{ color: "#B8860B" }}>-</span>LINK</div>
                        <p style={{ fontSize: ".6rem", letterSpacing: ".3em", color: "rgba(28,18,8,.55)", textTransform: "uppercase", marginTop: ".3rem" }}>Complete Your Booking</p>
                    </div>
                    <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "1.6rem", cursor: "pointer", color: "rgba(28,18,8,.55)", lineHeight: 1 }}>×</button>
                </div>
                <div style={{ display: "flex", padding: "1rem 1.8rem", background: "#EDE6DA", borderBottom: "1px solid rgba(154,108,16,.18)", gap: "1rem" }}>
                    {[["Client", form.name], ["Service", form.service], ["Budget", form.budget]].map(([k, v], i) => (
                        <div key={i} style={{ flex: 1, borderRight: i < 2 ? "1px solid rgba(154,108,16,.18)" : "none", paddingRight: i < 2 ? "1rem" : "0" }}>
                            <div style={{ fontSize: ".52rem", letterSpacing: ".25em", textTransform: "uppercase", color: "#9A6C10" }}>{k}</div>
                            <div style={{ fontSize: ".75rem", color: "#1C1208", marginTop: ".2rem", fontWeight: 400 }}>{v || "—"}</div>
                        </div>
                    ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", padding: "1.2rem 1.8rem", borderBottom: "1px solid rgba(154,108,16,.18)", gap: 0 }}>
                    {["Choose Method", "Enter Details", "Confirm"].map((s, i) => (
                        <>
                            <div key={s} style={{ display: "flex", alignItems: "center", gap: ".5rem", fontSize: ".6rem", letterSpacing: ".15em", textTransform: "uppercase", color: step > i ? "#9A6C10" : "rgba(28,18,8,.45)" }}>
                                <span style={{ width: 22, height: 22, borderRadius: "50%", background: step > i ? "#9A6C10" : "#F2EDE4", border: "1px solid", borderColor: step > i ? "#9A6C10" : "rgba(154,108,16,.18)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".62rem", fontWeight: 600, color: step > i ? "#fff" : "rgba(28,18,8,.45)" }}>{i + 1}</span>
                                <span style={{ whiteSpace: "nowrap" }}>{s}</span>
                            </div>
                            {i < 2 && <div key={`line-${i}`} style={{ flex: 1, height: 1, background: "rgba(154,108,16,.18)", margin: "0 .6rem" }} />}
                        </>
                    ))}
                </div>
                <div style={{ padding: "1.6rem 1.8rem" }}>
                    {step === 1 && (
                        <>
                            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", letterSpacing: ".06em", color: "#120D04", marginBottom: "1.2rem" }}>Select a payment method</p>
                            {METHODS.map(m => (
                                <div key={m.id} onClick={() => setMethod(m.id)} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem 1.2rem", border: `1px solid ${method === m.id ? "#9A6C10" : "rgba(154,108,16,.18)"}`, background: method === m.id ? "#FBF8F3" : "#fff", cursor: "pointer", marginBottom: ".8rem", boxShadow: method === m.id ? "inset 3px 0 0 #9A6C10" : "none", transition: "all .25s" }}>
                                    <div style={{ flex: 1 }}>
                                        <strong style={{ fontSize: ".82rem", color: "#120D04", display: "block", marginBottom: ".15rem" }}>{m.label}</strong>
                                        <span style={{ fontSize: ".65rem", color: "rgba(28,18,8,.55)", fontWeight: 200 }}>{m.sub}</span>
                                    </div>
                                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: method === m.id ? "#9A6C10" : "#F2EDE4", border: `1px solid ${method === m.id ? "#9A6C10" : "rgba(154,108,16,.18)"}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: ".7rem" }}>{method === m.id ? "✓" : ""}</div>
                                </div>
                            ))}
                            <button onClick={() => setStep(2)} style={S.btnSubmit}>Continue →</button>
                        </>
                    )}
                    {step === 2 && (
                        <>
                            {method === "bank" ? (
                                <>
                                    <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", color: "#120D04", marginBottom: "1.2rem" }}>Bank Transfer Details</p>
                                    <div style={{ border: "1px solid rgba(154,108,16,.18)", marginBottom: "1rem" }}>
                                        {BANK_DETAILS.map(([k, v]) => (
                                            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: ".8rem 1.1rem", borderBottom: "1px solid rgba(154,108,16,.18)" }}>
                                                <span style={{ fontSize: ".75rem", color: "rgba(28,18,8,.55)", fontWeight: 200 }}>{k}</span>
                                                <strong style={{ fontSize: ".75rem", color: "#9A6C10", fontWeight: 600 }}>{v}</strong>
                                            </div>
                                        ))}
                                    </div>
                                    <p style={{ fontSize: ".68rem", color: "rgba(28,18,8,.55)", fontStyle: "italic", marginBottom: "1.2rem" }}>✦ Transfer your agreed amount and use your name as reference. Send proof to pay@orea-link.com</p>
                                </>
                            ) : (
                                <>
                                    <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", color: "#120D04", marginBottom: "1.2rem" }}>{method === "paypal" ? "PayPal" : "Card Details"}</p>
                                    {method === "card" && (
                                        <>
                                            {[["Cardholder Name", "John Doe", "text"], ["Card Number", "1234 5678 9012 3456", "text"], ["Expiry", "MM / YY", "text"], ["CVV", "···", "password"]].map(([label, ph, type]) => (
                                                <div key={label} style={{ marginBottom: "1rem" }}>
                                                    <label style={S.formLabel}>{label}</label>
                                                    <input placeholder={ph} type={type} style={{ ...S.formInput, marginTop: ".4rem" }} />
                                                </div>
                                            ))}
                                        </>
                                    )}
                                    {method === "paypal" && (
                                        <div style={{ textAlign: "center", padding: "1.5rem", border: "1px solid rgba(154,108,16,.18)", marginBottom: "1rem" }}>
                                            <p style={{ fontSize: ".75rem", color: "rgba(28,18,8,.55)", marginBottom: "1rem" }}>You will be redirected to PayPal to complete your payment securely.</p>
                                            <div style={{ marginBottom: "1rem" }}>
                                                <label style={S.formLabel}>PayPal Email</label>
                                                <input placeholder="you@paypal.com" type="email" style={{ ...S.formInput, marginTop: ".4rem" }} />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                            <div style={{ display: "flex", gap: ".8rem" }}>
                                <button onClick={() => setStep(1)} style={{ padding: ".9rem 1.4rem", background: "transparent", border: "1px solid rgba(154,108,16,.35)", color: "rgba(28,18,8,.55)", cursor: "pointer", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif" }}>← Back</button>
                                <button onClick={() => setStep(3)} style={{ ...S.btnSubmit, flex: 1 }}>Review & Confirm →</button>
                            </div>
                        </>
                    )}
                    {step === 3 && !sent && (
                        <>
                            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", color: "#120D04", marginBottom: "1.2rem" }}>Confirm your booking</p>
                            <div style={{ border: "1px solid rgba(154,108,16,.18)", marginBottom: "1.2rem" }}>
                                {[["Name", form.name], ["Email", form.email], ["Service", form.service], ["Budget", form.budget], ["Payment", { card: "Credit/Debit Card", paypal: "PayPal", bank: "Bank Transfer" }[method]]].map(([k, v]) => (
                                    <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: ".8rem 1.1rem", borderBottom: "1px solid rgba(154,108,16,.18)" }}>
                                        <span style={{ fontSize: ".78rem", color: "rgba(28,18,8,.55)", fontWeight: 200 }}>{k}</span>
                                        <strong style={{ fontSize: ".78rem", color: "#120D04", fontWeight: 600 }}>{v}</strong>
                                    </div>
                                ))}
                            </div>
                            <div style={{ textAlign: "center", fontSize: ".6rem", letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(28,18,8,.55)", padding: ".6rem", border: "1px solid rgba(154,108,16,.18)", background: "#F2EDE4", marginBottom: "1.2rem" }}>🔒 Secured · SSL Encrypted · OREA-LINK</div>
                            <div style={{ display: "flex", gap: ".8rem" }}>
                                <button onClick={() => setStep(2)} style={{ padding: ".9rem 1.4rem", background: "transparent", border: "1px solid rgba(154,108,16,.35)", color: "rgba(28,18,8,.55)", cursor: "pointer", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif" }}>← Back</button>
                                <button onClick={handleConfirm} style={{ ...S.btnSubmit, flex: 1 }}>Confirm & Send Booking ✦</button>
                            </div>
                        </>
                    )}
                    {step === 4 && (
                        <div style={{ textAlign: "center", padding: "1rem 0 .5rem" }}>
                            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg,#5C3D00,#9A6C10)", color: "#fff", fontSize: "1.8rem", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.2rem", boxShadow: "0 8px 28px rgba(154,108,16,.35)" }}>✓</div>
                            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "1.6rem", letterSpacing: ".06em", color: "#120D04", marginBottom: ".8rem" }}>Booking Confirmed!</h3>
                            <p style={{ fontSize: ".78rem", color: "rgba(28,18,8,.55)", lineHeight: 1.8, fontWeight: 200, marginBottom: ".4rem" }}>Thank you, <strong style={{ color: "#9A6C10" }}>{form.name.split(" ")[0]}</strong>. Your booking has been received.</p>
                            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: ".92rem", color: "#9A6C10", marginTop: ".4rem", marginBottom: "1.5rem" }}>We'll be in touch within 24 hours.</p>
                            <button onClick={onClose} style={S.btnSubmit}>Close & Done</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function Footer() {
    return (
        <footer style={{ background: "#F8F4EE", borderTop: "1px solid rgba(154,108,16,.18)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "3rem", maxWidth: 1200, margin: "0 auto", padding: "clamp(3rem,6vw,5rem) clamp(1.5rem,6vw,5rem) 0", paddingBottom: "2.5rem", borderBottom: "1px solid rgba(154,108,16,.18)" }}>
                <div>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 400, fontSize: "1.6rem", letterSpacing: ".2em", color: "#9A6C10", marginBottom: ".8rem" }}>OREA<span style={{ color: "#B8860B" }}>-</span>LINK</div>
                    <p style={{ fontSize: ".72rem", color: "rgba(28,18,8,.55)", fontWeight: 200, lineHeight: 1.8, marginBottom: ".4rem" }}>Linking Ideas Into The Beauty of Innovation.</p>
                    <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: ".85rem", color: "#9A6C10" }}>Where Ideas Meet Innovation</p>
                </div>
                {[["Services", ["Website Design", "Full-Stack Dev", "E-Commerce", "Landing Pages"]], ["Company", ["About Us", "Our Work", "Process", "Contact"]]].map(([title, links]) => (
                    <div key={title}>
                        <h4 style={{ fontSize: ".6rem", letterSpacing: ".3em", textTransform: "uppercase", color: "#9A6C10", fontWeight: 400, marginBottom: "1.2rem" }}>{title}</h4>
                        {links.map(l => <a key={l} href="#" style={{ display: "block", fontSize: ".72rem", color: "rgba(28,18,8,.55)", textDecoration: "none", fontWeight: 200, marginBottom: ".6rem", transition: "color .3s" }} onMouseEnter={e => e.target.style.color = "#9A6C10"} onMouseLeave={e => e.target.style.color = "rgba(28,18,8,.55)"}>{l}</a>)}
                    </div>
                ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "2rem", padding: "2rem clamp(1.5rem,6vw,5rem)", background: "#F2EDE4", borderBottom: "1px solid rgba(154,108,16,.18)", flexWrap: "wrap" }}>
                <p style={{ fontSize: ".58rem", letterSpacing: ".4em", textTransform: "uppercase", color: "#9A6C10", fontWeight: 400, whiteSpace: "nowrap", flexShrink: 0 }}>Connect With Us</p>
                <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
                    {SOCIAL_LINKS.map((s, i) => (
                        <a key={i} href="#" aria-label={s.label}
                            style={{ display: "flex", alignItems: "center", gap: ".55rem", padding: ".55rem 1.1rem", border: "1px solid rgba(154,108,16,.18)", background: "#fff", color: "rgba(28,18,8,.55)", textDecoration: "none", transition: "all .25s", position: "relative", overflow: "hidden" }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = "#9A6C10"; e.currentTarget.style.background = "#9A6C10"; e.currentTarget.style.color = "#fff"; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(154,108,16,.18)"; e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "rgba(28,18,8,.55)"; }}>
                            <span style={{ color: "inherit", display: "flex" }}>{s.icon}</span>
                            <span style={{ fontSize: ".58rem", letterSpacing: ".2em", textTransform: "uppercase", fontWeight: 400 }}>{s.label}</span>
                        </a>
                    ))}
                </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.4rem clamp(1.5rem,6vw,5rem)", flexWrap: "wrap", gap: ".8rem" }}>
                <p style={{ fontSize: ".6rem", color: "rgba(28,18,8,.3)", letterSpacing: ".12em", fontWeight: 200 }}>© 2024 OREA-LINK. All rights reserved.</p>
                <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontSize: ".78rem", color: "#9A6C10", letterSpacing: ".08em" }}>Where Ideas Meet Innovation</p>
            </div>
        </footer>
    );
}
const G = { gold: "#9A6C10", goldL: "#B8860B", ink: "#1C1208", inkM: "rgba(28,18,8,.55)", border: "rgba(154,108,16,.18)", borderS: "rgba(154,108,16,.35)", bg: "#F8F4EE", bg2: "#F2EDE4", bg3: "#EDE6DA", white: "#FFFFFF" };
const FONT_BODY = "'Montserrat', sans-serif";
const FONT_SERIF = "'Cormorant Garamond', serif";

const S = {
    intro: { position: "fixed", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#080808", zIndex: 500 },
    introGlow: { position: "absolute", width: 600, height: 600, background: "radial-gradient(ellipse at center,rgba(201,168,76,.15) 0%,transparent 70%)", borderRadius: "50%", animation: "glowPulse 4s ease-in-out infinite" },
    introLine: { position: "absolute", left: "50%", transform: "translateX(-50%)", height: 1, background: "linear-gradient(90deg,transparent,#C9A84C,transparent)", width: "min(520px,80vw)", animation: "none" },
    introLineTop: { top: "calc(50% - 110px)" },
    introLineBottom: { bottom: "calc(50% - 110px)" },
    ornament: { position: "absolute", width: 24, height: 24, borderColor: "#C9A84C", borderStyle: "solid" },
    orn_tl: { top: "calc(50% - 118px)", left: "calc(50% - 270px)", borderWidth: "1px 0 0 1px" },
    orn_tr: { top: "calc(50% - 118px)", right: "calc(50% - 270px)", borderWidth: "1px 1px 0 0" },
    orn_bl: { bottom: "calc(50% - 118px)", left: "calc(50% - 270px)", borderWidth: "0 0 1px 1px" },
    orn_br: { bottom: "calc(50% - 118px)", right: "calc(50% - 270px)", borderWidth: "0 1px 1px 0" },
    logoWrap: { position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 },
    logoPre: { fontFamily: FONT_BODY, fontWeight: 200, fontSize: ".65rem", letterSpacing: ".45em", color: "#C9A84C", textTransform: "uppercase" },
    logoMain: { fontFamily: FONT_SERIF, fontWeight: 300, fontSize: "clamp(3.4rem,10vw,6.5rem)", letterSpacing: ".18em", color: "transparent", background: "linear-gradient(135deg,#8A6820 0%,#E8C97A 45%,#C9A84C 70%,#F5E6B8 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", lineHeight: 1 },
    logoDash: { width: 120, height: 1, background: "linear-gradient(90deg,transparent,#E8C97A,transparent)" },
    logoSub: { fontFamily: FONT_BODY, fontWeight: 200, fontSize: ".62rem", letterSpacing: ".5em", color: "#C9A84C", textTransform: "uppercase" },
    loaderWrap: { position: "absolute", bottom: "calc(50% - 160px)", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 },
    loaderTrack: { width: "min(200px,40vw)", height: 1, background: "rgba(201,168,76,.2)", position: "relative", overflow: "hidden" },
    loaderFill: { position: "absolute", top: 0, left: 0, height: "100%", background: "linear-gradient(90deg,#8A6820,#E8C97A)", transition: "width .05s linear" },
    loaderPct: { fontSize: ".55rem", letterSpacing: ".3em", color: "#C9A84C", fontWeight: 200 },
    nav: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(248,244,238,.93)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${G.border}`, transition: "padding .3s, box-shadow .3s" },
    navLogo: { fontFamily: FONT_SERIF, fontWeight: 400, fontSize: "1.5rem", letterSpacing: ".2em", color: G.gold },
    navLinks: { display: "flex", gap: "2rem", listStyle: "none", alignItems: "center", margin: 0, padding: 0 },
    navLink: { fontSize: ".6rem", letterSpacing: ".3em", textTransform: "uppercase", color: G.inkM, textDecoration: "none", fontWeight: 400 },
    searchTrigger: { background: "none", border: `1px solid ${G.border}`, color: G.inkM, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
    searchBox: { position: "absolute", right: 0, top: "calc(100% + 8px)", display: "flex", alignItems: "center", background: G.white, border: `1px solid ${G.border}`, width: 280, zIndex: 200 },
    searchInput: { flex: 1, background: "none", border: "none", outline: "none", fontFamily: FONT_BODY, fontSize: ".72rem", fontWeight: 200, padding: ".55rem .85rem", color: G.ink, letterSpacing: ".04em" },
    searchClear: { background: "none", border: "none", cursor: "pointer", padding: ".4rem .6rem", color: G.inkM },
    searchResults: { position: "absolute", right: 0, top: "calc(100% + 52px)", width: 320, background: G.white, border: `1px solid ${G.border}`, boxShadow: "0 16px 48px rgba(0,0,0,.12)", zIndex: 300, maxHeight: 380, overflowY: "auto" },
    searchResultItem: { display: "flex", alignItems: "center", gap: ".6rem", padding: ".75rem 1rem", textDecoration: "none", borderBottom: `1px solid ${G.border}`, flexWrap: "wrap", cursor: "pointer" },
    srTag: { fontSize: ".48rem", letterSpacing: ".2em", textTransform: "uppercase", fontWeight: 600, padding: ".22rem .6rem", borderRadius: 2, whiteSpace: "nowrap", flexShrink: 0 },
    srTag_service: { background: "rgba(154,108,16,.12)", color: G.gold },
    srTag_action: { background: "rgba(40,200,64,.1)", color: "#28c840" },
    srTag_page: { background: "rgba(130,170,255,.1)", color: "#82aaff" },
    srTag_info: { background: "rgba(100,100,100,.1)", color: G.inkM },
    srTag_about: { background: "rgba(232,201,122,.12)", color: "#B8860B" },
    srTitle: { fontSize: ".74rem", fontWeight: 600, color: G.ink, letterSpacing: ".02em" },
    srDesc: { fontSize: ".62rem", color: G.inkM, fontWeight: 200, width: "100%", marginTop: ".1rem" },
    hero: { minHeight: "100vh", maxWidth: "100%", padding: "6rem clamp(1.5rem,6vw,5rem) 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "4rem", position: "relative", overflow: "hidden", background: G.bg },
    heroBgGrid: { position: "absolute", inset: 0, backgroundImage: `linear-gradient(${G.border} 1px,transparent 1px),linear-gradient(90deg,${G.border} 1px,transparent 1px)`, backgroundSize: "60px 60px", maskImage: "radial-gradient(ellipse at 60% 50%,black 30%,transparent 70%)", pointerEvents: "none" },
    heroCanvas: { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0, opacity: .6 },
    heroRings: { position: "absolute", top: "50%", left: "60%", transform: "translate(-50%,-50%)", pointerEvents: "none", zIndex: 0 },
    hring: { position: "absolute", borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%,-50%)", border: `1px solid ${G.border}` },
    hring1: { width: 320, height: 320, animation: "hringRotate 18s linear infinite" },
    hring2: { width: 480, height: 480, animation: "hringRotate 26s linear infinite reverse" },
    hring3: { width: 640, height: 640, animation: "hringRotate 36s linear infinite", opacity: .4 },
    heroGlow: { position: "absolute", top: "20%", left: "-10%", width: 700, height: 700, background: "radial-gradient(ellipse,rgba(154,108,16,.07) 0%,transparent 65%)", pointerEvents: "none", transition: "transform .6s ease" },
    heroContent: { flex: 1, maxWidth: 580, position: "relative", zIndex: 2 },
    heroEyebrow: { display: "flex", alignItems: "center", gap: ".6rem", fontSize: ".62rem", letterSpacing: ".3em", textTransform: "uppercase", color: G.gold, fontWeight: 400, marginBottom: "1.5rem", fontFamily: FONT_BODY },
    pulseDot: { width: 8, height: 8, borderRadius: "50%", background: G.gold, flexShrink: 0, animation: "pulse 2s ease-in-out infinite" },
    heroH1: { fontFamily: FONT_SERIF, fontWeight: 300, fontSize: "clamp(2.8rem,6vw,5rem)", letterSpacing: ".06em", lineHeight: 1.1, marginBottom: "1.5rem", color: "#120D04" },
    gradientText: { background: "linear-gradient(120deg,#5C3D00,#B8860B,#9A6C10)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", backgroundSize: "200% auto", animation: "gradShimmer 4s linear infinite" },
    heroBody: { fontSize: "clamp(.78rem,1.4vw,.9rem)", fontWeight: 200, color: G.inkM, lineHeight: 1.9, letterSpacing: ".04em", marginBottom: "2.5rem", maxWidth: 460, fontFamily: FONT_BODY },
    heroActions: { display: "flex", gap: "1.2rem", alignItems: "center", flexWrap: "wrap", marginBottom: "3rem" },
    heroStats: { display: "flex", gap: "2rem", alignItems: "center", flexWrap: "wrap" },
    heroVisual: { flex: 1, maxWidth: 460, position: "relative", zIndex: 2 },
    innoOrbWrap: { position: "relative", width: 280, height: 280, margin: "0 auto 1.5rem" },
    innoOrb: { width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(ellipse at 35% 35%,rgba(154,108,16,.18) 0%,rgba(138,104,32,.08) 50%,transparent 75%)", border: `1px solid rgba(154,108,16,.25)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", animation: "orbPulse 4s ease-in-out infinite" },
    innoOrbText: { position: "relative", zIndex: 5, display: "flex", flexDirection: "column", alignItems: "center", gap: ".3rem", textAlign: "center" },
    innoOrbLabel: { fontFamily: FONT_SERIF, fontSize: "1.3rem", fontWeight: 400, letterSpacing: ".25em", color: G.gold, lineHeight: 1 },
    innoOrbSub: { fontSize: ".55rem", letterSpacing: ".4em", textTransform: "uppercase", color: G.inkM, fontWeight: 200 },
    innoRing1: { position: "absolute", width: 110, height: 110, borderRadius: "50%", border: `1px dashed rgba(154,108,16,.2)`, top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: "orbRing 8s linear infinite" },
    innoRing2: { position: "absolute", width: 160, height: 160, borderRadius: "50%", border: `1px solid rgba(154,108,16,.2)`, top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: "orbRing 13s linear infinite reverse" },
    innoRing3: { position: "absolute", width: 210, height: 210, borderRadius: "50%", border: `1px dotted rgba(154,108,16,.15)`, top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: "orbRing 20s linear infinite", opacity: .5 },
    orbit: { position: "absolute", top: "50%", left: "50%", borderRadius: "50%", animation: "orbitSpin linear infinite" },
    orbit1: { width: 160, height: 160, marginTop: -80, marginLeft: -80, animationDuration: "8s" },
    orbit2: { width: 210, height: 210, marginTop: -105, marginLeft: -105, animationDuration: "13s", animationDirection: "reverse" },
    orbit3: { width: 260, height: 260, marginTop: -130, marginLeft: -130, animationDuration: "18s" },
    orbit4: { width: 220, height: 220, marginTop: -110, marginLeft: -110, animationDuration: "22s", animationDirection: "reverse" },
    orbitNode: { position: "absolute", top: 0, left: "50%", marginLeft: -14, marginTop: -14, width: 28, height: 28, background: G.white, border: `1px solid ${G.borderS}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: G.gold, boxShadow: "0 0 12px rgba(154,108,16,.2)", animation: "orbitNodeCounter linear infinite" },
    codeCard: { background: "#1C1208", border: `1px solid ${G.borderS}`, borderRadius: 4, overflow: "hidden", boxShadow: "0 20px 60px rgba(100,70,10,.15)", position: "relative", zIndex: 2, transform: "scale(.88)", transformOrigin: "top center", marginTop: "-1rem" },
    codeBar: { background: "#2a1e0a", padding: ".8rem 1rem", display: "flex", alignItems: "center", gap: ".5rem", borderBottom: "1px solid rgba(201,168,76,.15)" },
    codeBody: { padding: "1.4rem 1.6rem", fontFamily: "'Courier New',monospace", fontSize: ".82rem", lineHeight: 1.9, color: "#d4c5a0" },
    floatingBadge: { position: "absolute", background: G.white, border: `1px solid ${G.borderS}`, padding: ".5rem 1rem", fontSize: ".6rem", letterSpacing: ".1em", color: G.gold, fontWeight: 400, whiteSpace: "nowrap", boxShadow: "0 8px 30px rgba(100,70,10,.1)" },
    b1: { top: -18, right: 20, animation: "floatBadge 3.2s 0s ease-in-out infinite" },
    b2: { bottom: 60, left: -30, animation: "floatBadge 3.8s 1.1s ease-in-out infinite" },
    b3: { bottom: -16, right: 40, animation: "floatBadge 3.5s .6s ease-in-out infinite" },
    btnPrimary: { display: "inline-flex", alignItems: "center", padding: ".9rem 2.4rem", background: "linear-gradient(135deg,#5C3D00,#9A6C10)", color: "#fff", textDecoration: "none", fontSize: ".62rem", letterSpacing: ".3em", textTransform: "uppercase", fontWeight: 600, fontFamily: FONT_BODY, transition: "transform .3s, box-shadow .3s", cursor: "pointer", border: "none" },
    btnGhost: { fontSize: ".62rem", letterSpacing: ".3em", textTransform: "uppercase", color: G.gold, textDecoration: "none", fontWeight: 400, fontFamily: FONT_BODY, borderBottom: `1px solid rgba(154,108,16,.3)`, paddingBottom: 2 },
    btnSubmit: { display: "flex", alignItems: "center", justifyContent: "center", gap: ".8rem", padding: "1rem 2rem", width: "100%", background: "linear-gradient(135deg,#5C3D00,#9A6C10)", color: "#fff", border: "none", cursor: "pointer", fontFamily: FONT_BODY, fontSize: ".65rem", letterSpacing: ".3em", textTransform: "uppercase", fontWeight: 600 },
    section: { padding: "clamp(5rem,10vw,8rem) clamp(1.5rem,6vw,5rem)", maxWidth: 1200, margin: "0 auto" },
    sectionLabel: { fontSize: ".58rem", letterSpacing: ".5em", textTransform: "uppercase", color: G.gold, fontWeight: 400, marginBottom: "1rem", fontFamily: FONT_BODY },
    sectionH2: { fontFamily: FONT_SERIF, fontWeight: 300, fontSize: "clamp(2rem,5vw,3.2rem)", letterSpacing: ".06em", marginBottom: "1rem", color: "#120D04" },
    sectionSub: { fontSize: ".82rem", color: G.inkM, fontWeight: 200, letterSpacing: ".04em", marginBottom: "3rem", maxWidth: 500, fontFamily: FONT_BODY },
    servicesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 1.5, background: G.border, border: `1px solid ${G.border}` },
    serviceBadge: { position: "absolute", top: "1.2rem", right: "1.2rem", fontSize: ".52rem", letterSpacing: ".2em", textTransform: "uppercase", color: "#fff", background: G.gold, padding: ".3rem .7rem", fontWeight: 600 },
    serviceIcon: { fontSize: "1.8rem", color: G.gold, marginBottom: "1.2rem", lineHeight: 1 },
    serviceTitle: { fontFamily: FONT_SERIF, fontWeight: 400, fontSize: "1.3rem", letterSpacing: ".06em", marginBottom: ".8rem", color: "#120D04" },
    serviceDesc: { fontSize: ".75rem", color: G.inkM, lineHeight: 1.8, fontWeight: 200, marginBottom: "1.5rem", fontFamily: FONT_BODY },
    serviceTag: { fontSize: ".6rem", letterSpacing: ".2em", textTransform: "uppercase", color: G.gold, fontWeight: 400, fontFamily: FONT_BODY },
    processSteps: { display: "flex", alignItems: "flex-start", gap: 0, flexWrap: "wrap" },
    workTagPill: { display: "inline-block", fontSize: ".55rem", letterSpacing: ".3em", textTransform: "uppercase", fontWeight: 600, color: "#fff", background: "linear-gradient(135deg,#5C3D00,#9A6C10)", padding: ".3rem .9rem", marginBottom: "1rem" },
    metricItem: { background: G.white, padding: "2.5rem 2rem", textAlign: "center", display: "flex", flexDirection: "column", gap: ".5rem", alignItems: "center", transition: "background .3s" },
    metricNum: { fontFamily: FONT_SERIF, fontSize: "clamp(2.2rem,4vw,3.5rem)", fontWeight: 300, color: G.gold, lineHeight: 1 },
    metricLabel: { fontSize: ".58rem", letterSpacing: ".28em", textTransform: "uppercase", color: G.inkM, fontWeight: 200, fontFamily: FONT_BODY },
    testiArrow: { background: G.white, border: `1px solid ${G.border}`, color: G.gold, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all .25s", fontSize: "1.4rem" },
    formLabel: { fontSize: ".6rem", letterSpacing: ".2em", textTransform: "uppercase", color: G.gold, fontWeight: 400, fontFamily: FONT_BODY },
    formInput: { background: G.white, border: `1px solid ${G.border}`, color: G.ink, padding: ".9rem 1rem", fontFamily: FONT_BODY, fontSize: ".75rem", fontWeight: 200, outline: "none", width: "100%", appearance: "none", WebkitAppearance: "none" },
};

const KEYFRAMES = `
  @keyframes glowPulse    { 0%,100%{transform:scale(1);opacity:.5}50%{transform:scale(1.2);opacity:1} }
  @keyframes hringRotate  { from{transform:translate(-50%,-50%)rotate(0deg)}to{transform:translate(-50%,-50%)rotate(360deg)} }
  @keyframes orbPulse     { 0%,100%{box-shadow:0 0 40px rgba(154,108,16,.08),inset 0 0 40px rgba(154,108,16,.05)}50%{box-shadow:0 0 70px rgba(154,108,16,.18),inset 0 0 60px rgba(154,108,16,.1)} }
  @keyframes orbRing      { from{transform:translate(-50%,-50%)rotate(0deg)}to{transform:translate(-50%,-50%)rotate(360deg)} }
  @keyframes orbitSpin    { from{transform:rotate(0deg)}to{transform:rotate(360deg)} }
  @keyframes orbitNodeCounter { from{transform:rotate(0deg)}to{transform:rotate(-360deg)} }
  @keyframes floatBadge   { 0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)} }
  @keyframes gradShimmer  { 0%{background-position:0% center}50%{background-position:100% center}100%{background-position:0% center} }
  @keyframes pulse        { 0%{box-shadow:0 0 0 0 rgba(154,108,16,.6)}70%{box-shadow:0 0 0 10px rgba(154,108,16,0)}100%{box-shadow:0 0 0 0 rgba(154,108,16,0)} }
  @keyframes blink        { 0%,100%{opacity:1}50%{opacity:0} }
  @keyframes modalIn      { from{transform:translateY(30px) scale(.97);opacity:0}to{transform:translateY(0) scale(1);opacity:1} }
  * { box-sizing:border-box; margin:0; padding:0; }
  html { scroll-behavior:smooth; }
  body { font-family:'Montserrat',sans-serif; background:#F8F4EE; color:#1C1208; overflow-x:hidden; }
  #orea-progress { position:fixed;top:0;left:0;height:2px;width:0%;background:linear-gradient(90deg,#8A6820,#E8C97A,#C9A84C);z-index:9999;box-shadow:0 0 10px rgba(201,168,76,.5);transition:width .05s linear;pointer-events:none; }
`;


export default function OreaLink() {
    const [introDone, setIntroDone] = useState(false);
    const scrollY = useScrollY();


    useEffect(() => {
        const bar = document.getElementById("orea-progress") || (() => {
            const el = document.createElement("div"); el.id = "orea-progress"; document.body.prepend(el); return el;
        })();
        const update = () => {
            const total = document.body.scrollHeight - window.innerHeight;
            bar.style.width = (window.scrollY / total * 100) + "%";
        };
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    useEffect(() => {
        const t = setTimeout(() => setIntroDone(true), 5200);
        return () => clearTimeout(t);
    }, []);


    useEffect(() => {
        if (!document.querySelector(`link[href="${FONT_HREF}"]`)) {
            const link = document.createElement("link");
            link.rel = "stylesheet"; link.href = FONT_HREF;
            document.head.appendChild(link);
        }
    }, []);

    return (
        <>
            <style>{KEYFRAMES}</style>
            <div id="orea-progress" style={{ position: "fixed", top: 0, left: 0, height: 2, width: "0%", background: "linear-gradient(90deg,#8A6820,#E8C97A,#C9A84C)", zIndex: 9999, pointerEvents: "none" }} />
            <Intro done={introDone} />
            <div style={{ opacity: introDone ? 1 : 0, transition: "opacity 1.2s ease", transitionDelay: ".3s" }}>
                <a href="#booking" style={{ ...S.btnPrimary, position: "fixed", bottom: "2rem", right: "2rem", zIndex: 200, boxShadow: "0 8px 32px rgba(154,108,16,.45)", opacity: scrollY > 400 ? 1 : 0, transform: scrollY > 400 ? "translateY(0)" : "translateY(20px)", transition: "opacity .5s, transform .5s", pointerEvents: scrollY > 400 ? "all" : "none", gap: ".6rem" }}
                    onClick={e => { e.preventDefault(); document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }) }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>
                    <span>Book Now</span>
                </a>
                <Nav scrollY={scrollY} />
                <Hero />
                <Services />
                <Process />
                <OurWork />
                <Story />
                <ScrollPin />
                <Metrics />
                <Testimonials />
                <Booking />
                <Footer />
            </div>
        </>
    );
}



















