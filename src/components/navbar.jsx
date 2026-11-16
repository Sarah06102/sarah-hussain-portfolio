import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { ToggleBtn } from './togglebtn'
import { Button } from './ui/button'
import { RESUME_URL } from '../data/links'

const navItems = [
    { name: "About", href: "#About" },
    { name: "Experience", href: "#Experience" },
    { name: "Projects", href: "#Projects" },
    { name: "Skills", href: "#Skills" },
    { name: "Contact", href: "#Contact" },
];

export const NavBar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={clsx(
            'sticky top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-200',
            isScrolled || isMenuOpen ? 'border-border-gray bg-bg-header backdrop-blur-md' : 'border-transparent bg-transparent'
        )}>
            <div className="mx-auto flex h-14 max-w-[720px] items-center justify-between px-4 sm:px-6">
                <a href="#Home" className="text-body font-semibold text-text-primary">Sarah Hussain</a>

                <div className="flex items-center gap-1">
                    <div className="hidden items-center md:flex">
                        {navItems.map(item => (
                            <Button key={item.name} variant="ghost" size="sm" href={item.href}>{item.name}</Button>
                        ))}
                    </div>
                    <ToggleBtn />
                    <Button variant="primary" size="sm" href={RESUME_URL} download className="ml-1">Resume</Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setMenuOpen(open => !open)}
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
                    </Button>
                </div>
            </div>

            {isMenuOpen && (
                <div className="border-t border-border-gray bg-bg-base md:hidden">
                    <div className="mx-auto flex max-w-[720px] flex-col px-4 py-2">
                        {navItems.map(item => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="rounded-lg px-2 py-2.5 text-body text-text-secondary hover:bg-control-hover hover:text-text-primary"
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};
