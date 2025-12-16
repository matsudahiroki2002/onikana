import * as React from "react"
import { cn } from "@/lib/utils"

const Avatar = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { src?: string; fallback?: string }
>(({ className, src, fallback, ...props }, ref) => {
    const [hasError, setHasError] = React.useState(false)

    return (
        <div
            ref={ref}
            className={cn(
                "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
                className
            )}
            {...props}
        >
            {src && !hasError ? (
                <img
                    src={src}
                    alt="Avatar"
                    className="aspect-square h-full w-full object-contain bg-white"
                    onError={() => setHasError(true)}
                />
            ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground">
                    {fallback?.slice(0, 2).toUpperCase()}
                </div>
            )}
        </div>
    )
})
Avatar.displayName = "Avatar"

export { Avatar }
