import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   NAVBAR ROOT
---------------------------------------- */

export type NavbarProps = NativeProps<"nav">;

export function Navbar({
  children,
  class: className,
  ...props
}: NavbarProps) {
  return (
    <nav
      attrs={{
        "x-data": "{ mobileMenuIsOpen: false }",
      }}
      aria-label="Main navigation"
      class={cn(
        "relative flex w-full items-center justify-between gap-4 px-6 py-4",
        className,
      )}
      {...props}
    >
      {children}
    </nav>
  );
}

/* ----------------------------------------
   BRAND
---------------------------------------- */

export type NavbarBrandProps = NativeProps<"a">;

export function NavbarBrand({
  children,
  href = "/",
  class: className,
  ...props
}: NavbarBrandProps) {
  return (
    <a
      href={href}
      class={cn(
        "shrink-0 text-2xl font-bold text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

/* ----------------------------------------
   NAVBAR CONTENT
---------------------------------------- */

export type NavbarContentProps = NativeProps<"div">;

export function NavbarContent({
  children,
  class: className,
  ...props
}: NavbarContentProps) {
  return (
    <div
      class={cn(
        "flex min-w-0 flex-1 items-center justify-end gap-6",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   NAVBAR MENU
---------------------------------------- */

export type NavbarMenuProps = NativeProps<"ul">;

export function NavbarMenu({
  children,
  class: className,
  ...props
}: NavbarMenuProps) {
  return (
    <ul
      id="navbar-menu"
      class={cn(
        "absolute inset-x-0 top-full z-40 hidden flex-col gap-2",
        "border-b border-border bg-background p-4 shadow-lg",
        "md:static md:flex md:w-auto md:flex-row md:items-center",
        "md:gap-5 md:border-0 md:bg-transparent md:p-0 md:shadow-none",
        className,
      )}
      attrs={{
        "x-bind:class": "mobileMenuIsOpen ? '!flex' : 'hidden'",
        "x-on:click": "if ($event.target.closest('a')) mobileMenuIsOpen = false",
      }}
      {...props}
    >
      {children}
    </ul>
  );
}

/* ----------------------------------------
   NAVBAR ACTIONS
---------------------------------------- */

export type NavbarActionsProps = NativeProps<"div">;

export function NavbarActions({
  children,
  class: className,
  ...props
}: NavbarActionsProps) {
  return (
    <div
      class={cn(
        "flex shrink-0 items-center gap-3",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   MOBILE MENU TRIGGER
---------------------------------------- */

export type NavbarTriggerProps = NativeProps<"button">;

export function NavbarTrigger({
  children,
  class: className,
  ...props
}: NavbarTriggerProps) {
  return (
    <button
      type="button"
      aria-label="Toggle navigation"
      aria-controls="navbar-menu"
      class={cn(
        "inline-flex items-center justify-center rounded-md p-2",
        "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "md:hidden",
        className,
      )}
      attrs={{
        "x-on:click": "mobileMenuIsOpen = !mobileMenuIsOpen",
        "x-bind:aria-expanded": "mobileMenuIsOpen",
      }}
      {...props}
    >
      {children ?? (
        <>
          <svg
            x-cloak
            attrs={{
              "x-show": "!mobileMenuIsOpen",
            }}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>

          <svg
            x-cloak
            attrs={{
              "x-show": "mobileMenuIsOpen",
            }}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </>
      )}
    </button>
  );
}