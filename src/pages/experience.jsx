import { useId, useState } from 'react';
import { Briefcase, ChevronDown } from "lucide-react";
import clsx from 'clsx';
import { Section } from '../components/ui/section';
import { Badge } from '../components/ui/badge';

const experienceData = [
    {
        title: "Software Engineer",
        company: "CIBC",
        location: "Toronto, Ontario",
        term: "Fall 2026",
        logo: "/logos/cibc_logo.jpeg",
        points: [ 
            "Developing, testing, and debugging enterprise banking application features using Java, Spring Boot, and Go.",
            "Collaborating with developers, business analysts, and stakeholders to deliver multi-platform solutions within an Agile environment."
        ],
        skills: ["Java", "Spring Boot", "Go", "REST APIs", "Git", "Agile"],
    },
    {
        title: "Software Engineer",
        company: "MissionPerform",
        location: "Mississauga, Ontario",
        term: "Winter 2026",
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
        logo: "/logos/the_ambitious_app_logo.jpeg",
        logoScale: "zoomed-in",
        points: [
            "Increased reporting efficiency by 35% by using SQL & Tableau to create data visualizations on key performance metrics for Ambitious Lab's core education product, LabDash.",
        ],
        skills: ["SQL", "Tableau", "Data Visualization", "Performance Metrics Analysis", "KPI Dashboarding"],
    },
];

const logoScales = { "zoomed-out": "scale-98", "zoomed-in": "scale-110" };

const LogoFlip = ({ logo, company, logoScale }) => (
    <div className="flip-perspective shrink-0" aria-hidden="true">
        <div className="flip-card relative h-9 w-9">
            <div className="flip-face absolute inset-0 flex items-center justify-center rounded-lg bg-bg-tertiary text-text-secondary">
                <Briefcase size={15} />
            </div>
            <div className="flip-face flip-back absolute inset-0 overflow-hidden rounded-lg bg-bg-base shadow-low">
                <img src={logo} alt={`${company} logo`} className={clsx("h-full w-full object-cover", logoScales[logoScale] ?? "scale-100")} />
            </div>
        </div>
    </div>
);

const ExperienceItem = ({ title, company, location, term, points, skills, logo, logoScale, defaultOpen }) => {
    const [open, setOpen] = useState(defaultOpen);
    const panelId = useId();

    return (
        <li>
            <div className="flip-card-hover -mx-2 flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors duration-150 hover:bg-bg-secondary">
                <LogoFlip logo={logo} company={company} logoScale={logoScale} />
                <button
                    type="button"
                    onClick={() => setOpen(o => !o)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="flex min-w-0 flex-1 cursor-pointer items-start justify-between gap-4 text-left focus-visible:outline-none"
                >
                    <div className="min-w-0">
                        <p className="text-body font-medium text-text-primary">{company}</p>
                        <p className="text-body-small text-text-secondary">{title} · {location}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 pt-0.5">
                        <span className="text-body-small tabular-nums text-text-tertiary">{term}</span>
                        <ChevronDown size={14} className={clsx("text-text-tertiary transition-transform duration-150", open && "rotate-180")} />
                    </div>
                </button>
            </div>

            <div
                id={panelId}
                inert={!open}
                className={clsx("grid transition-[grid-template-rows] duration-200 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
                <div className="overflow-hidden">
                    <div className="pb-4 pl-12 pr-2">
                        <ul className="list-disc space-y-1 pl-4 text-body-spaced text-text-secondary marker:text-text-tertiary">
                            {points.map((point, i) => <li key={i}>{point}</li>)}
                        </ul>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                            {skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};

const Experience = () => {
    return (
        <Section id="Experience" title="Experience">
            <ul>
                {experienceData.map((exp, i) => (
                    <ExperienceItem key={exp.company} {...exp} defaultOpen={i === 0} />
                ))}
            </ul>
        </Section>
    );
};

export default Experience;
