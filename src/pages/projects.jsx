import { ArrowUpRight, Github } from 'lucide-react';
import { Section } from '../components/ui/section';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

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
    // {
    //     name: "MyPassVault",
    //     description: "Web-based password manager with secure credential storage, strong password generation, and strength validation with customizable rules.",
    //     skills: ["React", "Django", "Tailwind CSS", "RESTful API", "PostgreSQL"],
    //     github: "https://github.com/Sarah06102/MyPassVault",
    // },
    // {
    //     name: "TravelBuddy",
    //     description: "Full-stack MERN travel planner and expense tracker with itinerary creation, real-time budget tracking, and spending visualizations.",
    //     skills: ["React", "Node.js", "Express.js", "MongoDB", "RESTful API"],
    //     github: "https://github.com/Sarah06102/TravelBuddy",
    // },
];

const InProgressProjectData = [
    {
        name: "CodeScope",
        description: "AI-powered system that parses TypeScript codebases into function-level dependency graphs using AST traversal, enabling queries like “what calls this function?” and impact analysis across the codebase.",
        skills: ["Node.js", "TypeScript", "ts-morph", "Gemini API"],
        github: "https://github.com/Sarah06102/CodeScope",
    },
    {
        name: "SongScape",
        description: "Personalized music analytics and discovery platform that integrates with Spotify to visualize listening habits, explore top artists and tracks, and generate tailored music recommendations.",
        skills: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Spotify API", "Tailwind CSS"],
        github: "https://github.com/Sarah06102/SongScape",
    },
    // {
    //     name: "AutoTrack",
    //     description: "Expense tracker that automates spending logs, sets budgets, and visualizes financial habits with real-time sync and personalized insights.",
    //     skills: ["Django", "React", "PostgreSQL"],
    // },
    // {
    //     name: "InvestSmart",
    //     description: "Stock prediction app using historical market data and sentiment analysis to forecast trends and give personalized buy/hold/sell signals.",
    //     skills: ["React", "Flask", "PostgreSQL", "scikit-learn", "pandas"],
    // },
];

const ProjectCard = ({ project, inProgress }) => (
    <Card interactive className="flex flex-col p-4">
        <div className="flex items-start justify-between gap-3">
            <h3 className="text-body font-semibold text-text-primary">{project.name}</h3>
            {inProgress && <Badge tone="accent">In progress</Badge>}
        </div>
        <p className="mt-1.5 flex-1 text-body-small leading-5 text-text-secondary">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
            {project.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
        </div>
        {project.github && (
            <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-1 text-body-small font-medium text-text-secondary transition-colors duration-150 hover:text-accent"
            >
                <Github size={13} /> GitHub <ArrowUpRight size={12} />
            </a>
        )}
    </Card>
);

export const Projects = () => {
    return (
        <Section id="Projects" title="Projects">
            <div className="grid gap-3 sm:grid-cols-2">
                {ProjectData.map(p => <ProjectCard key={p.name} project={p} />)}
            </div>

            <h3 className="mt-8 mb-3 text-body-small font-medium text-text-tertiary">Currently building</h3>
            <div className="grid gap-3 sm:grid-cols-2">
                {InProgressProjectData.map(p => <ProjectCard key={p.name} project={p} inProgress />)}
            </div>
        </Section>
    );
};
