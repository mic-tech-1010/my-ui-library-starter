import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   BUTTON VARIANTS
---------------------------------------- */

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "alternate"
    | "inverse"
    | "info"
    | "danger"
    | "warning"
    | "success";

const buttonVariants: Record<ButtonVariant, string> = {
    primary: [
        "bg-primary",
        "text-primary-foreground",
        "border-primary",
        "hover:bg-primary/90",
        "focus-visible:outline-primary",
    ].join(" "),

    secondary: [
        "bg-secondary",
        "text-secondary-foreground",
        "border-secondary",
        "hover:bg-secondary/80",
        "focus-visible:outline-secondary",
    ].join(" "),

    alternate: [
        "bg-accent",
        "text-accent-foreground",
        "border-accent",
        "hover:bg-accent/80",
        "focus-visible:outline-accent",
    ].join(" "),

    inverse: [
        "bg-foreground",
        "text-background",
        "border-foreground",
        "hover:bg-foreground/90",
        "focus-visible:outline-foreground",
    ].join(" "),

    info: [
        "bg-primary/10",
        "text-primary",
        "border-primary/20",
        "hover:bg-primary/20",
        "focus-visible:outline-primary",
    ].join(" "),

    danger: [
        "bg-destructive",
        "text-destructive-foreground",
        "border-destructive",
        "hover:bg-destructive/90",
        "focus-visible:outline-destructive",
    ].join(" "),

    warning: [
        "bg-secondary",
        "text-secondary-foreground",
        "border-secondary",
        "hover:bg-secondary/80",
        "focus-visible:outline-secondary",
    ].join(" "),

    success: [
        "bg-primary",
        "text-primary-foreground",
        "border-primary",
        "hover:bg-primary/90",
        "focus-visible:outline-primary",
    ].join(" "),
};

/* ----------------------------------------
   BUTTON SIZES
---------------------------------------- */

export type ButtonSize =
    | "sm"
    | "default"
    | "lg"
    | "icon";

const buttonSizes: Record<ButtonSize, string> = {
    sm: "h-8 px-4 text-xs",

    default: "h-10 px-4 text-sm",

    lg: "h-11 px-6 text-sm",

    icon: "size-10 p-0",
};

/* ----------------------------------------
   BUTTON ROOT
---------------------------------------- */

export type ButtonProps = NativeProps<"button"> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
};

export function Button({
    children,
    class: className,
    variant = "primary",
    size = "default",
    loading = false,
    disabled = false,
    attrs,
    ...props
}: ButtonProps) {

    const buttonAttrs =
        typeof attrs === "string"
            ? attrs
            : {
                ...attrs,
                "aria-busy": loading ? "true" : undefined,
            };

    return (
        <button
            type="button"
            class={cn(
                // Base
                "inline-flex items-center justify-center gap-2",
                "whitespace-nowrap rounded-(--radius) border",
                "border-border font-medium tracking-wide text-center",
                "transition-colors",

                // Focus
                "focus-visible:outline-2",
                "focus-visible:outline-offset-2",

                // Active
                "active:opacity-80",

                // Disabled
                "disabled:pointer-events-none",
                "disabled:opacity-50",

                // Variant and size
                buttonVariants[variant],
                buttonSizes[size],

                // Custom classes
                className,
            )}
            disabled={disabled || loading}
            attrs={buttonAttrs}
            {...props}
        >
            {children}
        </button>
    );
}

/* ----------------------------------------
   BUTTON ICON
---------------------------------------- */

export type ButtonIconProps = NativeProps<"span">;

export function ButtonIcon({
    children,
    class: className,
    ...props
}: ButtonIconProps) {
    return (
        <span
            aria-hidden="true"
            class={cn(
                "inline-flex shrink-0 items-center justify-center",
                "[&>svg]:size-4",
                className,
            )}
            {...props}
        >
            {children}
        </span>
    );
}

/* ----------------------------------------
   BUTTON SPINNER
---------------------------------------- */

export type ButtonSpinnerProps = NativeProps<"svg">;

export function ButtonSpinner({
    class: className,
    ...props
}: ButtonSpinnerProps) {
    return (
        <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class={cn(
                "size-4 shrink-0",
                "animate-spin motion-reduce:animate-none",
                className,
            )}
            {...props}
        >
            <path
                opacity="0.25"
                d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"
            />

            <path
                d="M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z"
            />
        </svg>
    );
}