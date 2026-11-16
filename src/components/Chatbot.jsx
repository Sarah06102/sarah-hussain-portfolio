import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import ReactMarkdown from "react-markdown";
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import clsx from 'clsx';
import { Button } from './ui/button';
import { Input } from './ui/input';

const MotionDiv = motion.div;

const GREETING = "Hi there! Welcome to Sarah's portfolio. How can I help you learn more about her work and experience?";
const PROMPTS = [
    'Tell me about Sarah',
    'What projects has she done?',
    'What is Management Engineering?',
];

export default function Chatbot() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const chatRef = useRef(null);

    const sendMessage = async (text) => {
        if (!text.trim() || loading) return;

        setInput('');
        setMessages((prev) => [...prev, { role: 'user', content: text }]);
        setLoading(true);

        try {
            const res = await axios.post('https://chatbot-476r.onrender.com/api/chat', { message: text });
            setMessages((prev) => [...prev, { role: 'assistant', content: res.data.reply || 'No reply from Gemini.' }]);
        } catch (err) {
            console.error('Frontend error:', err);
            setMessages((prev) => [...prev, { role: 'assistant', content: 'Gemini failed to reply.' }]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        chatRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, [messages, loading]);

    useEffect(() => {
        if (open) {
            setMessages((prev) => (prev.length ? prev : [{ role: 'assistant', content: GREETING }]));
        }
    }, [open]);

    return (
        <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end">
            <AnimatePresence>
                {open && (
                    <MotionDiv
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="mb-3 flex h-[520px] max-h-[calc(100dvh-6rem)] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl bg-control-bg text-left shadow-medium"
                    >
                        {/* Header */}
                        <div className="flex h-12 shrink-0 items-center justify-between border-b border-border-gray pr-2 pl-4">
                            <h3 className="text-body font-semibold text-text-primary">Chat with SarahBot</h3>
                            <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close chat">
                                <X size={16} />
                            </Button>
                        </div>

                        {/* Messages */}
                        <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-3">
                            {messages.map((msg, i) => (
                                <div
                                    key={i}
                                    className={clsx(
                                        'max-w-[85%] rounded-2xl px-3 py-2 text-body-small leading-5 break-words [&_ol]:list-decimal [&_ol]:pl-4 [&_p+p]:mt-2 [&_ul]:list-disc [&_ul]:pl-4',
                                        msg.role === 'user'
                                            ? 'self-end bg-control-primary text-text-inverse'
                                            : 'self-start bg-bg-tertiary text-text-primary'
                                    )}
                                >
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                            ))}
                            {loading && (
                                <div className="self-start animate-pulse rounded-2xl bg-bg-tertiary px-3 py-2 text-body-small text-text-secondary">
                                    Typing…
                                </div>
                            )}
                            <div ref={chatRef} />
                        </div>

                        {/* Suggested prompts */}
                        <div className="flex shrink-0 gap-1.5 overflow-x-auto border-t border-border-gray px-3 py-2">
                            {PROMPTS.map((prompt) => (
                                <Button key={prompt} size="sm" className="shrink-0" onClick={() => sendMessage(prompt)} disabled={loading}>
                                    {prompt}
                                </Button>
                            ))}
                        </div>

                        {/* Input */}
                        <form
                            className="flex shrink-0 gap-2 border-t border-border-gray p-3"
                            onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                        >
                            <Input
                                className="flex-1"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask me anything..."
                                aria-label="Message"
                            />
                            <Button variant="primary" size="icon" type="submit" aria-label="Send" disabled={!input.trim() || loading} className="h-9 w-9">
                                <ArrowUp size={16} />
                            </Button>
                        </form>
                    </MotionDiv>
                )}
            </AnimatePresence>

            <button
                type="button"
                onClick={() => setOpen(o => !o)}
                aria-label={open ? 'Close chat' : 'Open chat'}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-control-primary text-text-inverse shadow-medium transition-colors duration-150 hover:bg-control-primary-hover focus-visible:shadow-low-focus focus-visible:outline-none"
            >
                {open ? <X size={18} /> : <MessageCircle size={18} />}
            </button>
        </div>
    );
}
