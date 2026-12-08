import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   TOOLTIP ROOT
---------------------------------------- */

export type TooltipProps = NativeProps<"div"> & {
  mode?: "hover" | "click";
};

export function Tooltip({
  children,
  mode = "hover",
  class: className,
  ...props
}: TooltipProps) {
  return (
    <div
      {...props}
      data-mode={mode}
      attrs={{
        "x-data": "{ open: false }",
        "x-on:click.outside": "open = false",
      }}
      class={cn("relative w-fit", className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   TOOLTIP TRIGGER
---------------------------------------- */

export type TooltipTriggerProps = NativeProps<"button"> & {
  contentId: string;
};

export function TooltipTrigger({
  children,
  contentId,
  class: className,
  attrs,
  ...props
}: TooltipTriggerProps) {
  return (
    <button
      {...props}
      type="button"
      aria-describedby={contentId}
      attrs={mergeAttrs(attrs, {
        "x-on:click": "$root.dataset.mode === 'click' && (open = !open)",
        "x-bind:aria-expanded":
          "$root.dataset.mode === 'click' ? open : undefined",
      })}
      class={cn(
        "peer rounded-md border border-border bg-muted px-4 py-2 font-medium text-foreground",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
    >
      {children}
    </button>
  );
}

/* ----------------------------------------
   TOOLTIP CONTENT
---------------------------------------- */

export type TooltipContentProps = NativeProps<"div">;

export function TooltipContent({
  children,
  class: className,
  attrs,
  ...props
}: TooltipContentProps) {
  return (
    <div
      {...props}
      role="tooltip"
      attrs={mergeAttrs(attrs, {
        "x-cloak": "",
        "x-show": "$root.dataset.mode === 'hover' || open",
        "x-transition.opacity.duration.150ms": "",
      })}
      class={cn(
        "pointer-events-none absolute bottom-full left-1/2 z-50 mb-2",
        "flex w-64 -translate-x-1/2 flex-col gap-1 rounded-md",
        "bg-popover p-2.5 text-xs text-popover-foreground shadow-md",
        "opacity-0 transition-opacity",
        "peer-hover:opacity-100 peer-focus-visible:opacity-100",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   TOOLTIP TITLE
---------------------------------------- */

export type TooltipTitleProps = NativeProps<"span">;

export function TooltipTitle({
  children,
  class: className,
  ...props
}: TooltipTitleProps) {
  return (
    <span
      {...props}
      class={cn("text-sm font-medium", className)}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------
   TOOLTIP DESCRIPTION
---------------------------------------- */

export type TooltipDescriptionProps = NativeProps<"p">;

export function TooltipDescription({
  children,
  class: className,
  ...props
}: TooltipDescriptionProps) {
  return (
    <p
      {...props}
      class={cn("text-balance leading-relaxed text-muted-foreground", className)}
    >
      {children}
    </p>
  );
}
