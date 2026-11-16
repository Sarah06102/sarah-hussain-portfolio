import clsx from 'clsx'

const tones = {
    neutral: 'bg-bg-tertiary text-text-secondary',
    accent: 'bg-accent-muted text-accent',
};

export const Badge = ({ tone = 'neutral', className, children }) => (
    <span className={clsx('inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-0.5 text-body-mini font-medium', tones[tone], className)}>
        {children}
    </span>
);
