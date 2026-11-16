import { FileText, Github, Linkedin, Mail } from 'lucide-react'
import { NavBar } from "../components/navbar"
import { Footer } from "../components/footer"
import Chatbot from "../components/Chatbot"
import { Button } from "../components/ui/button"
import { StatusDot } from "../components/ui/status-dot"
import { useTypewriter } from "../hooks/useTypewriter"
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "../data/links"
import { About } from "./about"
import Experience from "./experience"
import { Projects } from "./projects"
import { Skills } from "./skills"
import Contact from "./contact"

const GREETING = "Hi, I'm Sarah Hussain";

export const Home = () => {
    const { displayedText, done, retrigger } = useTypewriter(GREETING, 70);

    return (
        <div className="relative min-h-screen overflow-x-clip bg-bg-base text-left font-sans text-text-primary antialiased">
            <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />
            <NavBar />

            <div className="relative mx-auto max-w-[720px] px-4 sm:px-6">
                {/* ── Hero ── */}
                <header id="Home" className="animate-enter scroll-mt-16 pt-20 pb-12">
                    <h1
                        className="min-h-8 cursor-pointer select-none text-title"
                        onClick={retrigger}
                        title="Click to replay"
                        aria-label={GREETING}
                    >
                        <span aria-hidden="true">{displayedText}</span>
                        {!done && <span aria-hidden="true" className="ml-0.5 animate-pulse text-accent">|</span>}
                    </h1>

                    <p className="mt-3 max-w-[560px] text-body-spaced text-text-secondary">
                        Management Engineering student at Waterloo. I build backend services and
                        full-stack apps, with a focus on APIs and cloud infrastructure.
                    </p>

                    <StatusDot className="mt-4">Open to Summer 2027 internships in software development</StatusDot>

                    <div className="mt-6 flex flex-wrap gap-2">
                        <Button variant="primary" href={RESUME_URL} download>
                            <FileText size={14} /> Resume
                        </Button>
                        <Button href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                            <Github size={14} /> GitHub
                        </Button>
                        <Button href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                            <Linkedin size={14} /> LinkedIn
                        </Button>
                        <Button href={`mailto:${EMAIL}`}>
                            <Mail size={14} /> Email
                        </Button>
                    </div>
                </header>

                <About />
                <Experience />
                <Projects />
                <Skills />
                <Contact />
                <Footer />
            </div>

            <Chatbot />
        </div>
    );
};
