import { useEffect, useState } from 'react'

export function useTypewriter(text, speed = 80) {
    const [displayedText, setDisplayedText] = useState("");
    const [done, setDone] = useState(false);
    const [trigger, setTrigger] = useState(0);

    useEffect(() => {
        let i = 0;
        setDisplayedText("");
        setDone(false);
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, i + 1));
            i++;
            if (i === text.length) {
                clearInterval(interval);
                setDone(true);
            }
        }, speed);
        return () => clearInterval(interval);
    }, [text, speed, trigger]);

    return { displayedText, done, retrigger: () => setTrigger(t => t + 1) };
}
