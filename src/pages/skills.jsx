import clsx from 'clsx';
import { Section } from '../components/ui/section';
import { SiPython, SiJavascript, SiHtml5, SiCss3, SiSqlite, SiTypescript, SiReact, SiTailwindcss, SiDjango, SiGit, SiGithub, SiFigma, SiFirebase, SiPytorch, SiVercel, SiRender, SiMongodb, SiPostgresql } from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';
import { BiLogoVisualStudio } from 'react-icons/bi';
import { TbBrandReactNative } from 'react-icons/tb';
import { FaNodeJs } from 'react-icons/fa';

const row1 = [
    { icon: <SiJavascript />,      label: "JavaScript",   color: "#f7df1e" },
    { icon: <SiPython />,          label: "Python",       color: "#4584b6" },
    { icon: <SiReact />,           label: "React",        color: "#61dafb" },
    { icon: <SiTypescript />,      label: "TypeScript",   color: "#3178c6" },
    { icon: <FaNodeJs />,          label: "Node.js",      color: "#3c873a" },
    { icon: <SiTailwindcss />,     label: "Tailwind CSS", color: "#38bdf8" },
    { icon: <SiDjango />,          label: "Django",       color: "#44b78b" },
    { icon: <TbBrandReactNative />,label: "React Native", color: "#61dafb" },
    { icon: <SiFirebase />,        label: "Firebase",     color: "#ffca28" },
    { icon: <SiMongodb />,         label: "MongoDB",      color: "#47a248" },
    { icon: <SiPostgresql />,      label: "PostgreSQL",   color: "#336791" },
];

const row2 = [
    { icon: <SiHtml5 />,           label: "HTML5",        color: "#e34c26" },
    { icon: <SiCss3 />,            label: "CSS3",         color: "#264de4" },
    { icon: <SiSqlite />,          label: "SQL",          color: "#003b57" },
    { icon: <SiGit />,             label: "Git",          color: "#f05032" },
    { icon: <SiGithub />,          label: "GitHub",       color: "currentColor" },
    { icon: <BiLogoVisualStudio />, label: "VS Code",     color: "#007acc" },
    { icon: <SiFigma />,           label: "Figma",        color: "#f24e1e" },
    { icon: <FaAws />,             label: "AWS",          color: "#ff9900" },
    { icon: <SiVercel />,          label: "Vercel",       color: "currentColor" },
    { icon: <SiRender />,          label: "Render",       color: "#46e3b7" },
    { icon: <FaJava />,            label: "Java",         color: "#007396" },
    { icon: <SiPytorch />,         label: "PyTorch",      color: "#ee4c2c" },
];

const SkillPill = ({ icon, label, color }) => (
    <div className="flex shrink-0 select-none items-center gap-2 rounded-lg bg-control-bg px-3 py-1.5 shadow-low">
        <span className="text-[15px]" style={{ color }}>{icon}</span>
        <span className="text-body-small font-medium text-text-secondary">{label}</span>
    </div>
);

const MarqueeRow = ({ items, reverse = false }) => (
    <div className="marquee-mask flex overflow-hidden py-1">
        <div className={clsx("marquee-track", reverse ? "marquee-back" : "marquee-fwd")}>
            <div className="flex gap-2 pr-2">
                {items.map(s => <SkillPill key={s.label} {...s} />)}
            </div>
            <div className="flex gap-2 pr-2" aria-hidden="true">
                {items.map(s => <SkillPill key={s.label} {...s} />)}
            </div>
        </div>
    </div>
);

export const Skills = () => {
    return (
        <Section id="Skills" title="Skills">
            <div className="space-y-2">
                <MarqueeRow items={row1} />
                <MarqueeRow items={row2} reverse />
            </div>
        </Section>
    );
};
