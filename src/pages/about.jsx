import { Section } from '../components/ui/section';
import { Badge } from '../components/ui/badge';

const interests = ["Full-Stack Dev", "Cloud Computing", "Data Engineering", "ML / AI", "API Development", "DevOps"];
const strengths = ["Builder", "Problem Solver", "Systems Thinker"];
const stats = [
    { value: "5+", label: "Projects" },
    { value: "4", label: "Internships" },
    { value: "3+", label: "Years coding" },
];

const Row = ({ label, children }) => (
    <div className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:gap-4">
        <span className="pt-0.5 text-body-small text-text-tertiary">{label}</span>
        <div className="text-body text-text-primary">{children}</div>
    </div>
);

export const About = () => {
    return (
        <Section id="About" title="About">
            <div className="space-y-3 text-body-spaced text-text-secondary">
                <p>
                    I'm <span className="font-medium text-text-primary">Sarah Hussain</span>, a
                    Management Engineering student at the University of Waterloo. I build
                    thoughtful and tech-powered solutions, from full-stack apps to data dashboards.
                </p>
                <p>
                    My background blends engineering, design, and business, giving me a
                    systems-level mindset and a bias toward execution. I have shipped frontend
                    experiences in React and backend workflows in Python, Node.js, and SQL.
                </p>
                <p>
                    I am always looking for high-impact projects where I can grow fast and
                    contribute to teams that care about both people and product.
                </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2">
                {stats.map(stat => (
                    <div key={stat.label} className="rounded-xl bg-bg-secondary px-4 py-3">
                        <p className="text-title-mini tabular-nums text-text-primary">{stat.value}</p>
                        <p className="text-body-small text-text-tertiary">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 divide-y divide-border-gray border-y border-border-gray">
                <Row label="Education">
                    University of Waterloo · B.Eng, Management Engineering
                    <span className="block text-body-small text-text-tertiary">Expected 2029</span>
                </Row>
                <Row label="Interests">
                    <div className="flex flex-wrap gap-1.5">
                        {interests.map(i => <Badge key={i}>{i}</Badge>)}
                    </div>
                </Row>
                <Row label="Strengths">
                    <div className="flex flex-wrap gap-1.5">
                        {strengths.map(s => <Badge key={s}>{s}</Badge>)}
                    </div>
                </Row>
            </div>
        </Section>
    );
};
