import { useEffect } from 'react'
import useLocalStorage from 'use-local-storage'
import { Moon, Sun } from 'lucide-react'

export const ToggleBtn = () => {
    const [isDarkTheme, setDarkTheme] = useLocalStorage("isDarkTheme", false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDarkTheme);
        document.documentElement.style.backgroundColor = '';
    }, [isDarkTheme]);

    return (
        <button
            type="button"
            onClick={() => setDarkTheme(!isDarkTheme)}
            aria-label={isDarkTheme ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors duration-150 hover:bg-control-hover hover:text-text-primary focus-visible:shadow-low-focus focus-visible:outline-none"
        >
            {isDarkTheme ? <Sun size={16} /> : <Moon size={16} />}
        </button>
    );
};
