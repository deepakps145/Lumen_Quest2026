import { clsx } from 'clsx'

export function Card({ className, children, ...props }) {
    return (
        <div
            className={clsx(
                'rounded-2xl border border-gray-300 bg-gray-50 p-6 shadow-sm transition-colors hover:shadow-md hover:bg-gray-100',
                className,
            )}
            {...props}
        >
            {children}
        </div>
    )
}

export function CardHeader({ className, children }) {
    return <div className={clsx('mb-3', className)}>{children}</div>
}

export function CardTitle({ className, children }) {
    return <h3 className={clsx('text-lg font-semibold text-gray-900', className)}>{children}</h3>
}

export function CardDescription({ className, children }) {
    return <p className={clsx('text-sm text-gray-800 font-medium', className)}>{children}</p>
}
