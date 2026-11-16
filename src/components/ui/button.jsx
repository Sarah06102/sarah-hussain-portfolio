import { cva } from 'class-variance-authority'
import clsx from 'clsx'

const buttonStyles = cva(
    'inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-medium transition-[background-color,box-shadow,color] duration-150 focus-visible:shadow-low-focus focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            variant: {
                primary: 'bg-control-primary text-text-inverse hover:bg-control-primary-hover',
                secondary: 'bg-control-bg text-text-primary shadow-low hover:bg-control-hover hover:shadow-low-hover',
                ghost: 'text-text-secondary hover:bg-control-hover hover:text-text-primary',
            },
            size: {
                sm: 'h-7 px-2.5 text-body-small',
                md: 'h-8 px-3 text-body',
                icon: 'h-8 w-8',
            },
        },
        defaultVariants: { variant: 'secondary', size: 'md' },
    }
);

export const Button = ({ variant, size, href, className, children, ...props }) => {
    const classes = clsx(buttonStyles({ variant, size }), className);

    if (href) {
        return <a href={href} className={classes} {...props}>{children}</a>;
    }
    return <button type="button" className={classes} {...props}>{children}</button>;
};
