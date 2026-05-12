import { Code, Github, Clock } from 'lucide-react';
import useLocalStorage from 'use-local-storage';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';

const ProjectData = [
    {
        name: "Pledgely",
        description: "AI-powered platform that tracks political promises using real-time data and automated status generation with source attribution.",
        skills: ["React", "Node.js", "Express.js", "MongoDB", "Auth0", "REST APIs"],
        github: "https://github.com/Sarah06102/Pledgely",
    },
    {
        name: "TrackMyApps",
        description: "Chrome extension that saves job postings from LinkedIn to a personal Firebase dashboard. One click captures job details in real time.",
        skills: ["React", "Firebase", "Chrome API", "Tailwind CSS"],
        github: "https://github.com/Sarah06102/TrackMyApps",
    },
    {
        name: "MyPassVault",
        description: "Web-based password manager with secure credential storage, strong password generation, and strength validation with customizable rules.",
        skills: ["React", "Django", "Tailwind CSS", "RESTful API", "PostgreSQL"],
        github: "https://github.com/Sarah06102/MyPassVault",
    },
    {
        name: "TravelBuddy",
        description: "Full-stack MERN travel planner and expense tracker with itinerary creation, real-time budget tracking, and spending visualizations.",
        skills: ["React", "Node.js", "Express.js", "MongoDB", "RESTful API"],
        github: "https://github.com/Sarah06102/TravelBuddy",
    },
];

const InProgressProjectData = [
    {
        name: "CodeScope",
        description: "AI-powered system that parses TypeScript codebases into function-level dependency graphs using AST traversal, enabling queries like “what calls this function?” and impact analysis across the codebase.",
        skills: ["Node.js", "TypeScript", "ts-morph", "Gemini API"],
        github: "https://github.com/Sarah06102/CodeScope",
    },
    {
        name: "AutoTrack",
        description: "Expense tracker that automates spending logs, sets budgets, and visualizes financial habits with real-time sync and personalized insights.",
        skills: ["Django", "React", "PostgreSQL"],
    },
    {
        name: "InvestSmart",
        description: "Stock prediction app using historical market data and sentiment analysis to forecast trends and give personalized buy/hold/sell signals.",
        skills: ["React", "Flask", "PostgreSQL", "scikit-learn", "pandas"],
    },
];

const gradientBar = 'linear-gradient(90deg, #6366f1, #a855f7, #e879f9)';

const SpotlightCard = ({ project, isDarkTheme, isInProgress }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    const spotBg = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, rgba(168,85,247,0.13), transparent 80%)`;

    return (
        <div
            onMouseMove={handleMouseMove}
            className={`relative group rounded-2xl overflow-hidden flex flex-col card-transform hover:shadow-2xl cursor-default ${isDarkTheme ? 'dark-card-projects' : 'light-card-projects'}`}
        >
            {/* Mouse spotlight overlay */}
            <motion.div
                className="absolute inset-0 pointer-events-none rounded-2xl z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: spotBg }}
            />

            {/* Gradient top bar */}
            <div className="h-px w-full flex-shrink-0" style={{ background: gradientBar }} />

            <div className="relative z-10 p-6 flex flex-col flex-1">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg" style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)' }}>
                            <Code size={14} className="text-indigo-400" />
                        </div>
                        <h3 className="text-base font-bold">{project.name}</h3>
                    </div>
                    {isInProgress && (
                        <span className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full whitespace-nowrap ml-2 flex-shrink-0 font-medium"
                            style={{ background: 'rgba(234,179,8,0.12)', border: '1px solid rgba(234,179,8,0.25)', color: '#fbbf24' }}>
                            <Clock size={9} /> In Progress
                        </span>
                    )}
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed opacity-60 mb-5 flex-1 text-left">
                    {project.description}
                </p>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.skills.map((skill, i) => (
                        <span key={i} className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${isDarkTheme ? 'dark-projects-skills' : 'light-projects-skills'}`}>
                            {skill}
                        </span>
                    ))}
                </div>

                {/* GitHub */}
                {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-fuchsia-400 transition-colors mt-auto group/link w-fit">
                        <Github size={13} className="group-hover/link:scale-110 transition-transform" />
                        View on GitHub
                    </a>
                )}
            </div>
        </div>
    );
};

const SectionHeading = ({ chip, line1, accent }) => (
    <div className="text-center mb-14">
        <div className="flex justify-center mb-4">
            <span className="section-chip">{chip}</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black">
            {line1}{' '}
            <span className="grad-text">{accent}</span>
        </h2>
    </div>
);

export const Projects = () => {
    const [isDarkTheme] = useLocalStorage("isDarkTheme", false);

    return (
        <>
            <section id="Projects" className="py-32 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black mb-16">
                        Things I've{' '}
                        <span className="grad-text">Built</span>
                    </h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {ProjectData.map((p, i) => (
                            <SpotlightCard key={i} project={p} isDarkTheme={isDarkTheme} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-32 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black mb-16">
                        Currently{' '}
                        <span className="grad-text">Building</span>
                    </h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {InProgressProjectData.map((p, i) => (
                            <SpotlightCard key={i} project={p} isDarkTheme={isDarkTheme} isInProgress />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};
