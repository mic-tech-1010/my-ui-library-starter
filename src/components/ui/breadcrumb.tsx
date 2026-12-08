import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   BREADCRUMB
---------------------------------------- */

export type BreadcrumbProps = NativeProps<"nav">;

export function Breadcrumb({
  children,
  class: className,
  ...props
}: BreadcrumbProps) {
  return (
    <nav
      {...props}
      aria-label="Breadcrumb"
      class={cn(
        "text-sm font-medium text-muted-foreground",
        className
      )}
    >
      {children}
    </nav>
  );
}

/* ----------------------------------------
   BREADCRUMB LIST
---------------------------------------- */

export type BreadcrumbListProps = NativeProps<"ol">;

export function BreadcrumbList({
  children,
  class: className,
  ...props
}: BreadcrumbListProps) {
  return (
    <ol
      {...props}
      class={cn(
        "flex flex-wrap items-center gap-1",
        className
      )}
    >
      {children}
    </ol>
  );
}

/* ----------------------------------------
   BREADCRUMB ITEM
---------------------------------------- */

export type BreadcrumbItemProps = NativeProps<"li">;

export function BreadcrumbItem({
  children,
  class: className,
  ...props
}: BreadcrumbItemProps) {
  return (
    <li
      {...props}
      class={cn(
        "flex items-center gap-1.5",
        className
      )}
    >
      {children}
    </li>
  );
}

/* ----------------------------------------
   BREADCRUMB LINK
---------------------------------------- */

export type BreadcrumbLinkProps = NativeProps<"a">;

export function BreadcrumbLink({
  children,
  class: className,
  ...props
}: BreadcrumbLinkProps) {
  return (
    <a
      {...props}
      class={cn(
        "transition-colors hover:text-foreground",
        className
      )}
    >
      {children}
    </a>
  );
}

/* ----------------------------------------
   BREADCRUMB SEPARATOR
---------------------------------------- */

export type BreadcrumbSeparatorProps = NativeProps<"li">;

export function BreadcrumbSeparator({
  children,
  class: className,
  ...props
}: BreadcrumbSeparatorProps) {
  return (
    <li
      {...props}
      role="presentation"
      aria-hidden="true"
      class={cn(
        "flex items-center text-muted-foreground",
        className
      )}
    >
      {children ?? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          class="size-4"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m8.25 4.5 7.5 7.5-7.5 7.5"
          />
        </svg>
      )}
    </li>
  );
}

/* ----------------------------------------
   BREADCRUMB PAGE
---------------------------------------- */

export type BreadcrumbPageProps = NativeProps<"li">;

export function BreadcrumbPage({
  children,
  class: className,
  ...props
}: BreadcrumbPageProps) {
  return (
    <li
      {...props}
      aria-current="page"
      class={cn(
        "font-semibold text-foreground",
        className
      )}
    >
      {children}
    </li>
  );
}
