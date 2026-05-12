import { SiPython, SiJavascript, SiHtml5, SiCss3, SiSqlite, SiTypescript, SiReact, SiTailwindcss, SiDjango, SiGit, SiGithub, SiFigma, SiFirebase, SiPytorch, SiVercel, SiRender, SiMongodb, SiPostgresql } from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';
import { BiLogoVisualStudio } from 'react-icons/bi';
import { TbBrandReactNative } from 'react-icons/tb';
import { FaNodeJs } from 'react-icons/fa';
import useLocalStorage from 'use-local-storage';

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

const SkillPill = ({ icon, label, color, isDarkTheme }) => (
    <div className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border whitespace-nowrap select-none flex-shrink-0 transition-all duration-200 hover:scale-105 ${
        isDarkTheme
            ? 'bg-white/4 border-white/10 text-white/80 hover:border-indigo-400/40 hover:bg-indigo-500/10'
            : 'bg-white/70 border-indigo-200/60 text-slate-700 hover:border-indigo-400/50 hover:bg-white'
    }`}>
        <span className="text-lg" style={{ color }}>{icon}</span>
        <span className="text-xs font-semibold tracking-wide">{label}</span>
    </div>
);

export const Skills = () => {
    const [isDarkTheme] = useLocalStorage("isDarkTheme", false);

    return (
        <section id="Skills" className="py-32 overflow-hidden">
            {/* Header */}
            <div className="px-4 text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-black">
                    My{' '}
                    <span className="grad-text">Toolkit</span>
                </h2>
            </div>

            {/* Row 1 */}
            <div className="relative mb-4">
                <div className="flex overflow-hidden">
                    <div className="marquee-track marquee-fwd gap-3 px-3">
                        {[...row1, ...row1].map((s, i) => (
                            <SkillPill key={i} {...s} isDarkTheme={isDarkTheme} />
                        ))}
                    </div>
                </div>
                {/* Edge fades */}
                <div className="absolute inset-y-0 left-0 w-24 pointer-events-none" style={{
                    background: isDarkTheme
                        ? 'linear-gradient(to right, #030308, transparent)'
                        : 'linear-gradient(to right, #fafafe, transparent)'
                }} />
                <div className="absolute inset-y-0 right-0 w-24 pointer-events-none" style={{
                    background: isDarkTheme
                        ? 'linear-gradient(to left, #030308, transparent)'
                        : 'linear-gradient(to left, #fafafe, transparent)'
                }} />
            </div>

            {/* Row 2 */}
            <div className="relative">
                <div className="flex overflow-hidden">
                    <div className="marquee-track marquee-back gap-3 px-3">
                        {[...row2, ...row2].map((s, i) => (
                            <SkillPill key={i} {...s} isDarkTheme={isDarkTheme} />
                        ))}
                    </div>
                </div>
                <div className="absolute inset-y-0 left-0 w-24 pointer-events-none" style={{
                    background: isDarkTheme
                        ? 'linear-gradient(to right, #030308, transparent)'
                        : 'linear-gradient(to right, #fafafe, transparent)'
                }} />
                <div className="absolute inset-y-0 right-0 w-24 pointer-events-none" style={{
                    background: isDarkTheme
                        ? 'linear-gradient(to left, #030308, transparent)'
                        : 'linear-gradient(to left, #fafafe, transparent)'
                }} />
            </div>
        </section>
    );
};
