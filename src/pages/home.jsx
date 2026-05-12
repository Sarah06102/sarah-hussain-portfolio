import { Background } from "../components/background"
import { Footer } from "../components/footer"
import { NavBar } from "../components/navbar"
import { About } from "./about"
import { Projects } from "./projects"
import { Skills } from "./skills"
import { Mail, Github, Linkedin, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react'
import Chatbot from "../components/Chatbot"
import Experience from "./experience"
import Contact from "./contact"

export const ScrollFade = () => {
    const lastScrollY = useRef(window.scrollY);
    useEffect(() => {
        const elements = document.querySelectorAll('.fade-in-start');
        const observer = new IntersectionObserver((entries) => {
            const direction = window.scrollY > lastScrollY.current ? 'down' : 'up';
            lastScrollY.current = window.scrollY;
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(direction ? 'fade-in-up' : 'fade-in-down');
                    entry.target.classList.remove(direction ? 'fade-in-down' : 'fade-in-up');
                } else {
                    entry.target.classList.remove('fade-in-up', 'fade-in-down');
                }
            });
        }, { threshold: 0.1 });
        elements.forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);
    return null;
};

export function useTypewriter(text, speed = 80) {
    const [displayedText, setDisplayedText] = useState("");
    const [done, setDone] = useState(false);
    const [trigger, setTrigger] = useState(0);

    useEffect(() => {
        let i = 0;
        setDisplayedText("");
        setDone(false);
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, i + 1));
            i++;
            if (i === text.length) {
                clearInterval(interval);
                setDone(true);
            }
        }, speed);
        return () => clearInterval(interval);
    }, [text, speed, trigger]);

    return { displayedText, done, retrigger: () => setTrigger(t => t + 1) };
}


export const Home = () => {
    // Full phrase so the typewriter animates through "Hi, I'm Sarah Hussain"
    const { displayedText, done, retrigger } = useTypewriter("Hi, I'm Sarah Hussain", 80);

    // Split at character 8 — "Hi, I'm " / "Sarah Hussain"
    const hiPart   = displayedText.slice(0, 8);
    const namePart = displayedText.slice(8);
    const cursorInHi   = !done && displayedText.length <= 8;
    const cursorInName = !done && displayedText.length > 8;

    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <NavBar />
            <Background />
            <ScrollFade />

            {/* ── Hero ────────────────────────────────── */}
            <main id="Home" className="min-h-screen flex flex-col items-center justify-center px-4 pt-20">
                <div className="text-center space-y-8 max-w-4xl mx-auto w-full">

                    {/* Name — typewriter across both lines */}
                    <div
                        className="fade-in-start cursor-pointer select-none"
                        onClick={retrigger}
                        title="Click to replay"
                    >
                        {/* Greeting */}
                        <p className="text-xl md:text-2xl font-semibold opacity-55 mb-2 min-h-[1.5em]">
                            {hiPart}
                            {cursorInHi && <span className="animate-pulse text-indigo-400">|</span>}
                        </p>
                        {/* Name */}
                        <h1 className="text-5xl md:text-7xl font-black leading-tight min-h-[1.2em]">
                            <span className="grad-text">{namePart}</span>
                            {cursorInName && (
                                <span className="animate-pulse" style={{ color: '#e879f9' }}>|</span>
                            )}
                        </h1>
                    </div>

                    {/* Subtitle */}
                    <p className="text-lg md:text-xl opacity-60 max-w-2xl mx-auto leading-relaxed fade-in-start">
                        Management Engineering student @ the University of Waterloo - building
                        tech-powered solutions from full-stack apps to data dashboards.
                    </p>

                    {/* CTA buttons */}
                    <div className="flex items-center justify-center gap-4 flex-wrap fade-in-start">
                        <a
                            href="#Projects"
                            className="px-8 py-3 rounded-full bg-indigo-500 text-white font-semibold text-sm hover:bg-indigo-400 hover:shadow-[0_0_32px_rgba(99,102,241,0.55)] transition-all duration-300"
                        >
                            View My Work
                        </a>
                        <a
                            href="/Sarah Hussain Resume 05112026.docx.pdf"
                            download
                            className="px-8 py-3 rounded-full border border-indigo-500/40 font-semibold text-sm hover:border-indigo-400 hover:bg-indigo-500/10 transition-all duration-300"
                        >
                            Download Resume
                        </a>
                    </div>

                    {/* Social pill links */}
                    <div className="flex items-center justify-center gap-3 flex-wrap fade-in-start">
                        <a
                            href="https://www.linkedin.com/in/sarah-hussain01/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/25 hover:border-indigo-400/60 hover:bg-indigo-500/10 transition-all duration-300 text-sm opacity-75 hover:opacity-100"
                        >
                            <Linkedin size={15} /> LinkedIn
                        </a>
                        <a
                            href="https://github.com/Sarah06102"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/25 hover:border-indigo-400/60 hover:bg-indigo-500/10 transition-all duration-300 text-sm opacity-75 hover:opacity-100"
                        >
                            <Github size={15} /> GitHub
                        </a>
                        <a
                            href="mailto:sarah.hra06@gmail.com"
                            className="flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/25 hover:border-indigo-400/60 hover:bg-indigo-500/10 transition-all duration-300 text-sm opacity-75 hover:opacity-100"
                        >
                            <Mail size={15} /> Email
                        </a>
                    </div>

                    {/* Scroll indicator */}
                    <div className="pt-6 fade-in-start">
                        <a href="#About" className="inline-flex flex-col items-center gap-1 opacity-35 hover:opacity-65 transition-opacity">
                            <span className="text-xs tracking-[0.2em] uppercase">scroll</span>
                            <ChevronDown size={18} className="animate-bounce" />
                        </a>
                    </div>
                </div>
            </main>

            {/* Chatbot */}
            <Chatbot />

            <div className="fade-in-start"><About /></div>
            <div className="fade-in-start"><Skills /></div>
            <div className="fade-in-start"><Projects /></div>
            <div className="fade-in-start"><Experience /></div>
            <div className="fade-in-start"><Contact /></div>
            <Footer />
        </div>
    );
};
