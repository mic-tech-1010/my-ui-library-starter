import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   ALERT VARIANTS
---------------------------------------- */

export type AlertVariant =
    | "default"
    | "info"
    | "success"
    | "warning"
    | "danger";

const alertVariants: Record<AlertVariant, string> = {
    default: "border-border bg-card text-card-foreground",

    info: "border-info bg-info/10 text-card-foreground",

    success: "border-success bg-success/10 text-card-foreground",

    warning: "border-warning bg-warning/10 text-card-foreground",

    danger: "border-destructive bg-destructive/10 text-card-foreground",
};

/* ----------------------------------------
   ALERT
---------------------------------------- */

export type AlertProps = NativeProps<"div"> & {
    variant?: AlertVariant;
    dismissible?: boolean;
};

export function Alert({
    children,
    class: className,
    variant = "default",
    dismissible = false,
    role = "alert",
    ...props
}: AlertProps) {
    return (
        <div
            x-data={dismissible ? "{ alertIsVisible: true }" : undefined}
            x-show={dismissible ? "alertIsVisible" : undefined}
            x-cloak={dismissible ? true : undefined}
            x-transition:leave={dismissible ? "transition ease-in duration-300" : undefined}
            x-transition:leave-start={dismissible ? "opacity-100 scale-100" : undefined}
            x-transition:leave-end={dismissible ? "opacity-0 scale-90" : undefined}
            role={role}
            class={cn(
                "relative w-full overflow-hidden rounded-(--radius) border",
                alertVariants[variant],
                className
            )}
            {...props}
        >
            {children}

            {dismissible && (
                <AlertDismiss />
            )}
        </div>
    );
}

/* ----------------------------------------
   ALERT ICON
---------------------------------------- */

export type AlertIconProps = NativeProps<"div">;

export function AlertIcon({
    children,
    class: className,
    ...props
}: AlertIconProps) {
    return (
        <div
            aria-hidden="true"
            class={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full bg-current/10",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   ALERT CONTENT
---------------------------------------- */

export type AlertContentProps = NativeProps<"div">;

export function AlertContent({
    children,
    class: className,
    ...props
}: AlertContentProps) {
    return (
        <div
            class={cn(
                "flex min-w-0 flex-1 flex-col gap-2",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   ALERT TITLE
---------------------------------------- */

export type AlertTitleProps = NativeProps<"h5">;

export function AlertTitle({
    children,
    class: className,
    ...props
}: AlertTitleProps) {
    return (
        <h5
            class={cn(
                "text-sm font-semibold leading-none",
                className
            )}
            {...props}
        >
            {children}
        </h5>
    );
}

/* ----------------------------------------
   ALERT DESCRIPTION
---------------------------------------- */

export type AlertDescriptionProps = NativeProps<"div">;

export function AlertDescription({
    children,
    class: className,
    ...props
}: AlertDescriptionProps) {
    return (
        <div
            class={cn(
                "text-sm text-muted-foreground [&_p]:leading-relaxed",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   ALERT ACTIONS
---------------------------------------- */

export type AlertActionsProps = NativeProps<"div">;

export function AlertActions({
    children,
    class: className,
    ...props
}: AlertActionsProps) {
    return (
        <div
            class={cn(
                "flex flex-wrap items-center gap-4",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   ALERT DISMISS
---------------------------------------- */

export type AlertDismissProps = NativeProps<"button">;

export function AlertDismiss({
    children,
    class: className,
    ...props
}: AlertDismissProps) {
    return (
        <button
    type="button"
    aria-label="Dismiss alert"
    class={cn(
        "shrink-0 text-muted-foreground transition hover:text-foreground",
        className
    )}
    attrs={{
        "@click": "alertIsVisible = false",
    }}
    {...props}
>
    {children ?? (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
            aria-hidden="true"
        >
            <path d="M18 6 6 18M6 6l12 12" />
        </svg>
    )}
</button>
    );
}