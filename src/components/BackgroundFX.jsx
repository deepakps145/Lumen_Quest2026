export default function BackgroundFX() {
    return (
        <div className="pointer-events-none fixed inset-0 -z-10 bg-white">
            {/* Top radial accent - light theme only */}
            <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(34,197,94,0.08),transparent_70%)]" />

            {/* Subtle grid overlay - light theme only */}
            <svg
                className="absolute inset-0 h-full w-full opacity-[0.06]"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Bottom radial accent - light theme only */}
            <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_100%,rgba(34,197,94,0.04),transparent_70%)]" />

            {/* Light vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-50/30" />
        </div>
    )
}
