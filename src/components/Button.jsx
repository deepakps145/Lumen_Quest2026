import { clsx } from 'clsx'

export default function Button({
    as: As = 'button',
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...props
}) {
    const base = 'inline-flex items-center justify-center font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white transition-colors'
    const rounded = 'rounded-full'
    const sizes = {
        sm: 'text-sm px-3 py-1.5',
        md: 'text-sm px-5 py-2.5',
        lg: 'text-base px-6 py-3',
    }[size]

    const variants = {
        primary: 'text-white bg-gradient-to-b from-green-500 to-green-600 border border-green-500 hover:from-green-400 hover:to-green-500',
        secondary: 'text-gray-800 border border-gray-400 bg-gray-100 hover:bg-gray-200 hover:border-gray-500 transition-colors',
        ghost: 'text-gray-800 hover:text-gray-900 hover:bg-gray-100 border border-transparent',
    }[variant]

    return (
        <As className={clsx(base, rounded, sizes, variants, className)} {...props}>
            {children}
        </As>
    )
}
