import { ArrowUp, Heart } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="py-8 px-8 border-t border-indigo-500/15 flex flex-wrap justify-between items-center gap-4">
            <p className="text-xs opacity-40">
                &copy; {new Date().getFullYear()} Sarah Hussain — Built with React & Tailwind CSS
            </p>
            <a
                href="#Home"
                className="p-2 rounded-full border border-indigo-500/25 hover:border-indigo-400/60 hover:bg-indigo-500/10 text-indigo-400 transition-all duration-300"
                aria-label="Back to top"
            >
                <ArrowUp size={16} />
            </a>
        </footer>
    );
};
