import useLocalStorage from 'use-local-storage';


const interests = ["Full-Stack Dev", "Cloud Computing", "Data Engineering", "ML / AI", "API Development", "DevOps"];

export const About = () => {
    const [isDarkTheme] = useLocalStorage("isDarkTheme", false);

    const cell = `rounded-2xl border p-5 ${
        isDarkTheme
            ? 'bg-white/4 border-white/8'
            : 'bg-white/75 border-indigo-300/40 shadow-sm'
    }`;

    return (
        <section id="About" className="py-32 px-4">
            <div className="max-w-5xl mx-auto">
                {/* Heading */}
                <h2 className="text-3xl md:text-5xl font-black text-center mb-16">
                    About{' '}
                    <span className="grad-text">Me</span>
                </h2>

                {/* Bento grid */}
                <div className="grid grid-cols-3 grid-rows-[auto_auto_auto] gap-4">

                    {/* Bio */}
                    <div className={`col-span-2 row-span-2 ${cell} flex flex-col justify-between min-h-[240px]`}>
                        <div className="space-y-4 text-left text-sm leading-relaxed">
                            <p>
                                I'm{' '}
                                <span className="font-bold text-indigo-400">Sarah Hussain</span>, a
                                Management Engineering student at the University of Waterloo. I build
                                thoughtful and tech-powered solutions, from full-stack apps to data dashboards.
                            </p>
                            <p className="opacity-65">
                                My background blends engineering, design, and business, giving me a
                                systems-level mindset and a bias toward execution. I have shipped frontend
                                experiences in React and backend workflows in Python, Node.js, and SQL.
                            </p>
                            <p className="opacity-65">
                                I am always looking for high-impact projects where I can grow fast and
                                contribute to teams that care about both people and product.
                            </p>
                        </div>
                        {/* Mini tags at bottom */}
                        <div className="flex gap-2 mt-5 flex-wrap">
                            {["Builder", "Problem Solver", "Systems Thinker"].map(t => (
                                <span key={t} className="text-xs px-3 py-1 rounded-full border border-fuchsia-500/25 bg-fuchsia-500/8 text-fuchsia-300 font-medium">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Stat: Projects */}
                    <div className={`${cell} flex flex-col items-center justify-center text-center gap-1`}>
                        <span className="text-4xl font-black grad-text">5+</span>
                        <span className="text-xs opacity-50 font-semibold uppercase tracking-widest">Projects</span>
                    </div>

                    {/* Stat: Internships */}
                    <div className={`${cell} flex flex-col items-center justify-center text-center gap-1`}>
                        <span className="text-4xl font-black grad-text">4</span>
                        <span className="text-xs opacity-50 font-semibold uppercase tracking-widest">Internships</span>
                    </div>

                    {/* Education */}
                    <div className={`col-span-2 ${cell} text-left`}>
                        <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2">Education</p>
                        <p className="font-bold text-sm">University of Waterloo</p>
                        <p className="text-xs opacity-55 mt-0.5">B.Eng, Management Engineering · Expected 2029</p>
                    </div>

                    {/* Years */}
                    <div className={`${cell} flex flex-col items-center justify-center text-center gap-1`}>
                        <span className="text-4xl font-black grad-text">3+</span>
                        <span className="text-xs opacity-50 font-semibold uppercase tracking-widest">Yrs coding</span>
                    </div>

                    {/* Interests */}
                    <div className={`col-span-3 ${cell} text-left`}>
                        <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Interests</p>
                        <div className="flex flex-wrap gap-2">
                            {interests.map(i => (
                                <span key={i} className={`text-xs px-3 py-1.5 rounded-full border font-medium ${
                                    isDarkTheme
                                        ? 'border-indigo-500/25 bg-indigo-500/10 text-indigo-300'
                                        : 'border-indigo-300/50 bg-indigo-50 text-indigo-600'
                                }`}>
                                    {i}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Open to */}
                    <div className={`col-span-3 ${cell} flex items-center gap-4`}>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                        <div className="text-left">
                            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-0.5">Open To</p>
                            <p className="text-sm opacity-65">Summer 2026 internships in software development, product, or data.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
