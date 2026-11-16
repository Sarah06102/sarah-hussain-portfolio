import clsx from 'clsx'

export const StatusDot = ({ className, children }) => (
    <p className={clsx('inline-flex items-center gap-2 text-body-small text-text-secondary', className)}>
        <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
        </span>
        {children}
    </p>
);
