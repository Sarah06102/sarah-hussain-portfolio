import { ArrowUp, Github, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { GITHUB_URL, LINKEDIN_URL } from "../data/links";

export const Footer = () => {
    return (
        <footer className="mt-12 flex items-center justify-between border-t border-border-gray py-6">
            <p className="text-body-small text-text-tertiary">
                &copy; {new Date().getFullYear()} Sarah Hussain
            </p>
            <div className="flex items-center">
                <Button variant="ghost" size="icon" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github size={15} />
                </Button>
                <Button variant="ghost" size="icon" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin size={15} />
                </Button>
                <Button variant="ghost" size="icon" href="#Home" aria-label="Back to top">
                    <ArrowUp size={15} />
                </Button>
            </div>
        </footer>
    );
};
