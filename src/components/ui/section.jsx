import clsx from 'clsx'

export const Section = ({ id, title, className, children }) => (
    <section id={id} className={clsx('scroll-mt-16 py-12', className)}>
        <h2 className="mb-5 text-title-mini text-text-primary">{title}</h2>
        {children}
    </section>
);
