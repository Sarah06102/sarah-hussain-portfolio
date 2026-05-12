import { useEffect, useRef } from 'react';
import useLocalStorage from 'use-local-storage';

export const Background = () => {
    const spotRef = useRef(null);
    const [isDarkTheme] = useLocalStorage("isDarkTheme", false);

    useEffect(() => {
        const move = (ev) => {
            if (!spotRef.current) return;
            spotRef.current.style.setProperty('--x', `${ev.clientX}px`);
            spotRef.current.style.setProperty('--y', `${ev.clientY}px`);
        };
        window.addEventListener('mousemove', move);
        return () => window.removeEventListener('mousemove', move);
    }, []);

    return (
        <>
            {/* Base colour */}
            <div
                className="fixed inset-0 -z-30 pointer-events-none"
                style={{ backgroundColor: isDarkTheme ? '#030308' : '#f2efff' }}
            />

            {isDarkTheme ? (
                /* ── Dark: deep glowing blobs ──────────── */
                <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
                    <div className="bg-blob" style={{
                        width: 700, height: 700,
                        background: 'radial-gradient(circle, rgba(79,70,229,0.55) 0%, transparent 70%)',
                        top: -200, left: -150,
                        '--dur': '12s', '--delay': '0s',
                    }} />
                    <div className="bg-blob" style={{
                        width: 600, height: 600,
                        background: 'radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(236,72,153,0.3) 60%, transparent 80%)',
                        top: '35%', right: -180,
                        '--dur': '15s', '--delay': '-5s',
                    }} />
                    <div className="bg-blob" style={{
                        width: 500, height: 500,
                        background: 'radial-gradient(circle, rgba(232,121,249,0.35) 0%, transparent 70%)',
                        bottom: -100, left: '25%',
                        '--dur': '18s', '--delay': '-9s',
                    }} />
                    <div className="bg-blob" style={{
                        width: 400, height: 400,
                        background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)',
                        top: '55%', left: '10%',
                        '--dur': '20s', '--delay': '-3s',
                    }} />
                </div>
            ) : (
                /* ── Light: vivid colourful blobs on lavender ── */
                <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
                    {/* Top-left — bright indigo */}
                    <div className="bg-blob" style={{
                        width: 650, height: 650,
                        background: 'radial-gradient(circle, rgba(99,102,241,0.38) 0%, transparent 70%)',
                        top: -180, left: -120,
                        '--dur': '13s', '--delay': '0s',
                    }} />
                    {/* Right — vivid violet-pink */}
                    <div className="bg-blob" style={{
                        width: 550, height: 550,
                        background: 'radial-gradient(circle, rgba(168,85,247,0.38) 0%, rgba(236,72,153,0.22) 60%, transparent 80%)',
                        top: '28%', right: -150,
                        '--dur': '16s', '--delay': '-4s',
                    }} />
                    {/* Bottom-centre — fuchsia */}
                    <div className="bg-blob" style={{
                        width: 480, height: 480,
                        background: 'radial-gradient(circle, rgba(232,121,249,0.3) 0%, transparent 70%)',
                        bottom: -80, left: '30%',
                        '--dur': '19s', '--delay': '-8s',
                    }} />
                    {/* Extra centre soft indigo */}
                    <div className="bg-blob" style={{
                        width: 350, height: 350,
                        background: 'radial-gradient(circle, rgba(129,140,248,0.25) 0%, transparent 70%)',
                        top: '50%', left: '5%',
                        '--dur': '22s', '--delay': '-11s',
                    }} />
                </div>
            )}

            {/* Dot grid */}
            <div
                className={`fixed inset-0 -z-10 pointer-events-none ${isDarkTheme ? 'dot-grid-dark' : 'dot-grid-light'}`}
                style={{ opacity: isDarkTheme ? 0.5 : 0.55 }}
            />

            {/* Mouse spotlight */}
            <div
                ref={spotRef}
                className="fixed inset-0 -z-10 pointer-events-none"
                style={{
                    backgroundImage: isDarkTheme
                        ? 'radial-gradient(circle 500px at var(--x,50%) var(--y,30%), rgba(99,102,241,0.07) 0%, transparent 100%)'
                        : 'radial-gradient(circle 500px at var(--x,50%) var(--y,30%), rgba(99,102,241,0.18) 0%, transparent 100%)',
                }}
            />
        </>
    );
};
