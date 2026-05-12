import React, { useState } from 'react';
import useLocalStorage from 'use-local-storage';
import { Phone, Mail, MapPin, Github, Linkedin, Send } from 'lucide-react';
import emailjs from 'emailjs-com';

const contactItems = [
    { icon: Phone,    color: "text-violet-400",  label: "Phone",    value: "(778) 228-4350",                         href: null },
    { icon: Mail,     color: "text-indigo-400",  label: "Email",    value: "sarah.hra06@gmail.com",                  href: "mailto:sarah.hra06@gmail.com" },
    { icon: MapPin,   color: "text-purple-400",  label: "Location", value: "Waterloo, Ontario, Canada",              href: null },
    { icon: Github,   color: "text-slate-400",   label: "GitHub",   value: "Sarah06102",                            href: "https://github.com/Sarah06102" },
    { icon: Linkedin, color: "text-blue-400",    label: "LinkedIn", value: "sarah-hussain01",                       href: "https://www.linkedin.com/in/sarah-hussain01/" },
];

const Contact = () => {
    const [isDarkTheme] = useLocalStorage("isDarkTheme", false);
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState(null);

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = e => {
        e.preventDefault();
        emailjs.send(
            'service_1ckudor',
            'template_hoy46p9',
            { name: form.name, email: form.email, subject: form.subject || 'New Contact', message: form.message },
            'bX7gsmZR0VtRQVL0z'
        ).then(() => {
            setForm({ name: '', email: '', subject: '', message: '' });
            setStatus("success");
            setTimeout(() => setStatus(null), 5000);
        }).catch(err => {
            console.error("Message failed to send:", err);
            setStatus("error");
        });
    };

    const inputClass = `w-full p-3 rounded-xl text-sm transition-all ${isDarkTheme ? 'dark-contact-input' : 'light-contact-input'}`;

    return (
        <section id="Contact" className="py-32 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Section header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black">
                        Let's{" "}
                        <span className="grad-text">connect</span>
                    </h2>
                    <p className="mt-4 opacity-55 max-w-md mx-auto text-sm">
                        Open to internships, collabs, and cool projects. Drop me a message!
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-10 items-start">
                    {/* Left — contact info */}
                    <div className="flex-1 space-y-4">
                        {contactItems.map(({ icon: Icon, color, label, value, href }) => (
                            <div key={label} className={`flex items-center gap-4 p-4 rounded-2xl border border-indigo-500/15 bg-indigo-500/5 transition-all hover:border-indigo-500/30`}>
                                <div className={`w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 ${color}`}>
                                    <Icon size={18} />
                                </div>
                                <div className="text-left">
                                    <p className="text-xs font-semibold uppercase tracking-widest opacity-45 mb-0.5">{label}</p>
                                    {href ? (
                                        <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                                            {value}
                                        </a>
                                    ) : (
                                        <p className="text-sm font-medium opacity-75">{value}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right — form */}
                    <form
                        onSubmit={handleSubmit}
                        className={`flex-1 p-7 rounded-2xl ${isDarkTheme ? 'dark-card-contact' : 'light-card-contact'}`}
                    >
                        <h3 className="text-lg font-bold mb-6">Send a message</h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                            <input type="text"  name="name"    placeholder="Your name"  className={inputClass} value={form.name}    onChange={handleChange} required />
                            <input type="email" name="email"   placeholder="Your email" className={inputClass} value={form.email}   onChange={handleChange} required />
                        </div>
                        <input
                            type="text" name="subject" placeholder="Subject"
                            className={`${inputClass} mb-4`}
                            value={form.subject} onChange={handleChange}
                        />
                        <textarea
                            name="message" placeholder="Your message" rows="5"
                            className={`${inputClass} mb-6 resize-none`}
                            value={form.message} onChange={handleChange} required
                        />

                        <button
                            type="submit"
                            className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_28px_rgba(99,102,241,0.45)] transition-all duration-300 cursor-pointer"
                        >
                            <Send size={15} /> Send Message
                        </button>

                        {status === "success" && (
                            <p className="text-emerald-400 text-sm mt-4 text-center">Message sent successfully!</p>
                        )}
                        {status === "error" && (
                            <p className="text-red-400 text-sm mt-4 text-center">Failed to send. Please try again.</p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
