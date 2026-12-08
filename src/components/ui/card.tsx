import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   CARD
---------------------------------------- */

export type CardProps = NativeProps<"div">;

export function Card({
    children,
    class: className,
    ...props
}: CardProps) {
    return (
        <div
            class={cn(
                "flex flex-col gap-6 rounded-(--radius) border border-border bg-card py-6 text-card-foreground shadow-sm",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   CARD HEADER
---------------------------------------- */

export type CardHeaderProps = NativeProps<"div">;

export function CardHeader({
    children,
    class: className,
    ...props
}: CardHeaderProps) {
    return (
        <div
            class={cn(
                "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-[>[data-slot=card-action]]:grid-cols-[1fr_auto] [&.border-b]:pb-6",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   CARD TITLE
---------------------------------------- */

export type CardTitleProps = NativeProps<"h3">;

export function CardTitle({
    children,
    class: className,
    ...props
}: CardTitleProps) {
    return (
        <h3
            class={cn(
                "leading-none font-semibold",
                className
            )}
            {...props}
        >
            {children}
        </h3>
    );
}

/* ----------------------------------------
   CARD DESCRIPTION
---------------------------------------- */

export type CardDescriptionProps = NativeProps<"p">;

export function CardDescription({
    children,
    class: className,
    ...props
}: CardDescriptionProps) {
    return (
        <p
            class={cn(
                "text-sm text-muted-foreground",
                className
            )}
            {...props}
        >
            {children}
        </p>
    );
}

/* ----------------------------------------
   CARD ACTION
---------------------------------------- */

export type CardActionProps = NativeProps<"div">;

export function CardAction({
    children,
    class: className,
    ...props
}: CardActionProps) {
    return (
        <div
            data-slot="card-action"
            class={cn(
                "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   CARD CONTENT
---------------------------------------- */

export type CardContentProps = NativeProps<"div">;

export function CardContent({
    children,
    class: className,
    ...props
}: CardContentProps) {
    return (
        <div
            class={cn(
                "px-6",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/* ----------------------------------------
   CARD FOOTER
---------------------------------------- */

export type CardFooterProps = NativeProps<"div">;

export function CardFooter({
    children,
    class: className,
    ...props
}: CardFooterProps) {
    return (
        <div
            class={cn(
                "flex items-center px-6 [&.border-t]:pt-6",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}