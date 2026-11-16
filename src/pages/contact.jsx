import { useState } from 'react';
import { Phone, Mail, MapPin, Github, Linkedin, Send } from 'lucide-react';
import emailjs from 'emailjs-com';
import { Section } from '../components/ui/section';
import { Card } from '../components/ui/card';
import { Input, Textarea } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/links';

const contactItems = [
    { icon: Mail,     label: "Email",    value: EMAIL,                       href: `mailto:${EMAIL}` },
    { icon: Linkedin, label: "LinkedIn", value: "sarah-hussain01",           href: LINKEDIN_URL },
    { icon: Github,   label: "GitHub",   value: "Sarah06102",                href: GITHUB_URL },
    { icon: Phone,    label: "Phone",    value: "(778) 228-4350",            href: null },
    { icon: MapPin,   label: "Location", value: "Waterloo, Ontario, Canada", href: null },
];

const Contact = () => {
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

    return (
        <Section id="Contact" title="Contact">
            <p className="mb-5 text-body-spaced text-text-secondary">
                Open to internships, collabs, and cool projects. Drop me a message!
            </p>

            <ul className="divide-y divide-border-gray border-y border-border-gray">
                {contactItems.map(item => {
                    const Icon = item.icon;
                    return (
                        <li key={item.label} className="flex items-center gap-3 py-2.5">
                            <Icon size={15} className="shrink-0 text-text-tertiary" />
                            <span className="w-20 shrink-0 text-body-small text-text-tertiary">{item.label}</span>
                            {item.href ? (
                                <a
                                    href={item.href}
                                    target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                                    rel="noopener noreferrer"
                                    className="truncate text-body text-text-primary transition-colors duration-150 hover:text-accent"
                                >
                                    {item.value}
                                </a>
                            ) : (
                                <span className="truncate text-body text-text-primary">{item.value}</span>
                            )}
                        </li>
                    );
                })}
            </ul>

            <Card as="form" onSubmit={handleSubmit} className="mt-6 space-y-3 p-5">
                <h3 className="text-body font-semibold text-text-primary">Send a message</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input type="text" name="name" placeholder="Your name" aria-label="Your name" value={form.name} onChange={handleChange} required />
                    <Input type="email" name="email" placeholder="Your email" aria-label="Your email" value={form.email} onChange={handleChange} required />
                </div>
                <Input type="text" name="subject" placeholder="Subject" aria-label="Subject" value={form.subject} onChange={handleChange} />
                <Textarea name="message" placeholder="Your message" aria-label="Your message" rows={5} value={form.message} onChange={handleChange} required />

                <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button variant="primary" type="submit">
                        <Send size={14} /> Send message
                    </Button>
                    {status === "success" && <p className="text-body-small text-green" role="status">Message sent successfully!</p>}
                    {status === "error" && <p className="text-body-small text-red" role="alert">Failed to send. Please try again.</p>}
                </div>
            </Card>
        </Section>
    );
};

export default Contact;
