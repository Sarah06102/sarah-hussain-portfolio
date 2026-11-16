import clsx from 'clsx'

export const Card = ({ as = 'div', interactive = false, className, ...props }) => {
    const Tag = as;

    return (
        <Tag
            className={clsx(
                'rounded-xl bg-control-bg shadow-low',
                interactive && 'transition-shadow duration-150 hover:shadow-low-hover',
                className
            )}
            {...props}
        />
    );
};
