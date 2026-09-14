import React from 'react';
import { Briefcase } from "lucide-react";
import useLocalStorage from 'use-local-storage';

const experienceData = [
    {
        title: "Software Engineer",
        company: "CIBC",
        location: "Toronto, Ontario",
        term: "Fall 2026",
        termColor: "indigo",
        logo: "/logos/cibc_logo.jpeg",
        points: [ 
            "Developing, testing, and debuging enterprise banking application features using Java, Spring Boot, and Go.",
            "Collaborating with developers, business analysts, and stakeholders to deliver multi-platform solutions within an Agile environment."
        ],
        skills: ["Java", "Spring Boot", "Go", "REST APIs", "Git", "Agile"],
    },
    {
        title: "Software Engineer",
        company: "MissionPerform",
        location: "Mississauga, Ontario",
        term: "Winter 2026",
        termColor: "indigo",
        logo: "/logos/missionperform_logo.jpeg",
        points: [
            "Drive development of high-impact features for a mobile-first React Native + MERN platform, collaborating with executive leadership.",
            "Enhance backend functionality by refining existing Node.js API endpoints to support new features.",
            "Influence product and technical decisions through close collaboration with the CTO in an early-stage startup setting.",
        ],
        skills: ["React/React Native", "JavaScript", "RESTful API Design", "Node.js", "Git & GitHub"],
    },
    {
        title: "Software Engineer, Backend",
        company: "teaBOT (YC S15)",
        location: "Remote",
        term: "Fall 2025",
        termColor: "violet",
        logo: "/logos/myteabot_logo.jpeg",
        points: [
            "Migrated backend services from AWS Elastic Beanstalk to AWS Lambda and API Gateway to improve scalability and reduce infrastructure costs.",
            "Refactored code into modular, event-driven functions and designed secure RESTful APIs for seamless client integrations.",
            "Automated deployments with CI/CD pipelines and enhanced monitoring using CloudWatch for greater reliability.",
        ],
        skills: ["AWS", "Node.js/JavaScript", "RESTful API Design", "Event-Driven Architecture", "CI/CD"],
    },
    {
        title: "M&A Analyst",
        company: "Westonview Partners",
        location: "Remote",
        term: "Summer 2025",
        termColor: "purple",
        logo: "/logos/westonviewpartners_logo.jpeg",
        points: [
            "Conducted industry research and profiled acquisition targets using Excel and databases to support deal sourcing, outreach, and preliminary financial analysis.",
            "Analyzed key business metrics and market trends to assess attractiveness of targets and inform investment decisions.",
            "Supported due diligence by gathering and reviewing company information and summarizing findings for advisory discussions.",
        ],
        skills: ["Financial Modeling & Valuation", "Industry & Market Research", "Excel", "M&A Deal Sourcing"],
    },
    {
        title: "Product Manager Intern",
        company: "Shomigo",
        location: "Remote",
        term: "Fall 2024",
        termColor: "indigo",
        logo: "/logos/shopshomigo_logo.jpeg",
        logoScale: "zoomed-out",
        points: [
            "Collaborated with an 8-person cross-functional team across engineering, design, and marketing to develop and launch a B2C mobile app and Chrome extension.",
            "Enabled shoppers to save products across their favorite online stores and share them for feedback.",
            "Worked under the mentorship of a Senior Product Manager to drive product development from 0 to 250 MAUs in 2 months.",
        ],
        skills: ["Product Management", "User Research", "Agile Methodology", "B2C Product Development", "Cross-functional Collaboration"],
    },
    {
        title: "Data Analytics Intern",
        company: "Ambitious Labs",
        location: "Remote",
        term: "Summer 2024",
        termColor: "violet",
        logo: "/logos/the_ambitious_app_logo.jpeg",
        logoScale: "zoomed-in",
        points: [
            "Increased reporting efficiency by 35% by using SQL & Tableau to create data visualizations on key performance metrics for Ambitious Lab's core education product, LabDash.",
        ],
        skills: ["SQL", "Tableau", "Data Visualization", "Performance Metrics Analysis", "KPI Dashboarding"],
    },
];

const termColors = {
    indigo: "bg-indigo-500/15 text-indigo-300 border border-indigo-500/25",
    violet: "bg-violet-500/15 text-violet-300 border border-violet-500/25",
    purple: "bg-purple-500/15 text-purple-300 border border-purple-500/25",
};

const ExperienceCard = ({ title, company, location, term, termColor, points, skills, logo, logoScale }) => {
    const [isDarkTheme] = useLocalStorage("isDarkTheme", false);

    return (
        <div className={`relative pl-8 border-l-2 border-indigo-500/40 ml-5 mb-8 ${isDarkTheme ? 'dark-card-experience' : 'light-card-experience'}`}>

            {/* Timeline dot with flip card logo */}
            <div className="absolute -left-5 flip-perspective">
                <button type="button" aria-label={company} className="flip-card-hover focus:outline-none">
                    <div className="relative w-9 h-9 rounded-full bg-indigo-500 flip-card">
                        <div className="absolute inset-0 flex items-center justify-center flip-face">
                            <Briefcase className="w-4 h-4 text-white" />
                        </div>
                        <div className="absolute inset-0 rounded-full flip-face flip-back overflow-hidden">
                            <img
                                src={logo}
                                alt={`${company} logo`}
                                className={`w-full h-full object-cover ${logoScale === "zoomed-out" ? "scale-98" : logoScale === "zoomed-in" ? "scale-110" : "scale-100"}`}
                            />
                        </div>
                    </div>
                </button>
            </div>

            {/* Glass card body */}
            <div className={`rounded-2xl p-5 ${isDarkTheme ? 'dark-card' : 'light-card'}`} style={{ transition: 'none' }}>
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="text-left">
                        <h3 className="text-base font-bold">{title}</h3>
                        <p className="text-sm font-medium opacity-70">{company}</p>
                        <p className="text-xs opacity-45 mt-0.5">{location}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap ml-3 flex-shrink-0 ${termColors[termColor] || termColors.indigo}`}>
                        {term}
                    </span>
                </div>

                {/* Bullet points */}
                <ul className="space-y-1.5 mb-4">
                    {points.map((point, i) => (
                        <li key={i} className="flex gap-2 text-sm opacity-70 text-left">
                            <span className="text-indigo-400 flex-shrink-0 mt-0.5">▸</span>
                            {point}
                        </li>
                    ))}
                </ul>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                    {skills.map((skill, i) => (
                        <span key={i} className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${isDarkTheme ? 'dark-projects-skills' : 'light-projects-skills'}`}>
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Experience = () => {
    return (
        <section id="Experience" className="py-32 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Section label */}
                <h2 className="text-3xl md:text-5xl font-black text-center mb-16">
                    Where I've{" "}
                    <span className="grad-text">Worked</span>
                </h2>

                {experienceData.map((exp, i) => (
                    <ExperienceCard key={i} {...exp} />
                ))}
            </div>
        </section>
    );
};

export default Experience;
