import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   DIALOG ROOT
---------------------------------------- */

export type DialogProps = NativeProps<"div"> & {
  closeOnEscape?: boolean;
};

export function Dialog({
  children,
  class: className,
  closeOnEscape = true,
  attrs,
  ...props
}: DialogProps) {
  return (
    <div
      {...props}
      class={cn("contents", className)}
      attrs={mergeAttrs(attrs, {
        "x-data": "{ dialogIsOpen: false }",
        "x-on:keydown.escape.window": closeOnEscape
          ? "dialogIsOpen = false"
          : undefined,
      })}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   DIALOG TRIGGER
---------------------------------------- */

export type DialogTriggerProps = NativeProps<"button">;

export function DialogTrigger({
  children,
  class: className,
  attrs,
  ...props
}: DialogTriggerProps) {
  return (
    <button
      {...props}
      type="button"
      class={cn(className)}
      attrs={mergeAttrs(attrs, {
        "x-on:click": "dialogIsOpen = true",
        "aria-haspopup": "dialog",
      })}
    >
      {children}
    </button>
  );
}

/* ----------------------------------------
   DIALOG CONTENT
   Overlay / backdrop
---------------------------------------- */

export type DialogContentProps = NativeProps<"div"> & {
  closeOnOutsideClick?: boolean;
};

export function DialogContent({
  children,
  class: className,
  closeOnOutsideClick = true,
  attrs,
  ...props
}: DialogContentProps) {
  return (
    <div
      {...props}
      x-cloak
      class={cn(
        "fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4",
        className
      )}
      attrs={mergeAttrs(attrs, {
        "x-show": "dialogIsOpen",
        "x-transition.opacity": "",
        "x-on:click.self": closeOnOutsideClick
          ? "dialogIsOpen = false"
          : undefined,
        "aria-hidden": "!dialogIsOpen",
      })}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   DIALOG PANEL
---------------------------------------- */

export type DialogPanelProps = NativeProps<"div">;

export function DialogPanel({
  children,
  class: className,
  attrs,
  ...props
}: DialogPanelProps) {
  return (
    <div
      {...props}
      role="dialog"
      aria-modal="true"
      class={cn(
        "relative w-full max-w-lg rounded-(--radius) border border-border bg-background text-foreground shadow-lg",
        className
      )}
      attrs={mergeAttrs(attrs, {
        "x-transition": "",
        "x-trap.inert.noscroll": "dialogIsOpen",
      })}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   DIALOG HEADER
---------------------------------------- */

export type DialogHeaderProps = NativeProps<"div">;

export function DialogHeader({
  children,
  class: className,
  ...props
}: DialogHeaderProps) {
  return (
    <div
      {...props}
      class={cn("flex flex-col gap-1.5 p-6", className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   DIALOG TITLE
---------------------------------------- */

export type DialogTitleProps = NativeProps<"h2">;

export function DialogTitle({
  children,
  class: className,
  ...props
}: DialogTitleProps) {
  return (
    <h2
      {...props}
      class={cn("text-lg font-semibold leading-none", className)}
    >
      {children}
    </h2>
  );
}

/* ----------------------------------------
   DIALOG DESCRIPTION
---------------------------------------- */

export type DialogDescriptionProps = NativeProps<"p">;

export function DialogDescription({
  children,
  class: className,
  ...props
}: DialogDescriptionProps) {
  return (
    <p
      {...props}
      class={cn("text-sm text-muted-foreground", className)}
    >
      {children}
    </p>
  );
}

/* ----------------------------------------
   DIALOG FOOTER
---------------------------------------- */

export type DialogFooterProps = NativeProps<"div">;

export function DialogFooter({
  children,
  class: className,
  ...props
}: DialogFooterProps) {
  return (
    <div
      {...props}
      class={cn(
        "flex flex-col-reverse gap-2 p-6 sm:flex-row sm:justify-end",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   DIALOG CLOSE
---------------------------------------- */

export type DialogCloseProps = NativeProps<"button">;

export function DialogClose({
  children,
  class: className,
  attrs,
  ...props
}: DialogCloseProps) {
  return (
    <button
      {...props}
      type="button"
      class={cn(className)}
      attrs={mergeAttrs(attrs, {
        "x-on:click": "dialogIsOpen = false",
      })}
    >
      {children}
    </button>
  );
}