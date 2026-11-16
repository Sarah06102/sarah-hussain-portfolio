import clsx from 'clsx'

const fieldStyles = 'w-full rounded-lg bg-control-bg px-3 text-body text-text-primary shadow-low transition-shadow duration-150 placeholder:text-text-tertiary hover:shadow-low-hover focus:shadow-low-focus focus:outline-none';

export const Input = ({ className, ...props }) => (
    <input className={clsx(fieldStyles, 'h-9', className)} {...props} />
);

export const Textarea = ({ className, ...props }) => (
    <textarea className={clsx(fieldStyles, 'resize-none py-2', className)} {...props} />
);
