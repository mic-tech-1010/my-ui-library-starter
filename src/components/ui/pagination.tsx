import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   PAGINATION ROOT
---------------------------------------- */

export type PaginationProps = NativeProps<"nav">;

export function Pagination({
  children,
  class: className,
  ...props
}: PaginationProps) {
  return (
    <nav
      {...props}
      aria-label="Pagination"
      class={cn("w-full", className)}
    >
      {children}
    </nav>
  );
}

/* ----------------------------------------
   PAGINATION LIST
---------------------------------------- */

export type PaginationListProps = NativeProps<"ul">;

export function PaginationList({
  children,
  class: className,
  ...props
}: PaginationListProps) {
  return (
    <ul
      {...props}
      class={cn(
        "flex shrink-0 items-center gap-2 text-sm font-medium",
        className
      )}
    >
      {children}
    </ul>
  );
}

/* ----------------------------------------
   PAGINATION ITEM
---------------------------------------- */

export type PaginationItemProps = NativeProps<"li">;

export function PaginationItem({
  children,
  class: className,
  ...props
}: PaginationItemProps) {
  return (
    <li {...props} class={cn(className)}>
      {children}
    </li>
  );
}

/* ----------------------------------------
   PAGINATION LINK
---------------------------------------- */

export type PaginationLinkProps = NativeProps<"a"> & {
  isActive?: boolean;
};

export function PaginationLink({
  children,
  isActive = false,
  class: className,
  ...props
}: PaginationLinkProps) {
  return (
    <a
      {...props}
      aria-current={isActive ? "page" : undefined}
      class={cn(
        "flex size-6 items-center justify-center rounded-md p-1",
        isActive
          ? "bg-primary font-bold text-primary-foreground"
          : "text-foreground hover:text-primary",
        className
      )}
    >
      {children}
    </a>
  );
}

/* ----------------------------------------
   PREVIOUS PAGE
---------------------------------------- */

export type PaginationPreviousProps = NativeProps<"a"> & {
  label?: string;
};

export function PaginationPrevious({
  children,
  label = "Previous",
  class: className,
  ...props
}: PaginationPreviousProps) {
  return (
    <a
      {...props}
      aria-label="Previous page"
      class={cn(
        "flex items-center rounded-md p-1 text-foreground hover:text-primary",
        className
      )}
    >
      {children ?? (
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            class="size-6"
          >
            <path
              fill-rule="evenodd"
              d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
              clip-rule="evenodd"
            />
          </svg>
          {label}
        </>
      )}
    </a>
  );
}

/* ----------------------------------------
   NEXT PAGE
---------------------------------------- */

export type PaginationNextProps = NativeProps<"a"> & {
  label?: string;
};

export function PaginationNext({
  children,
  label = "Next",
  class: className,
  ...props
}: PaginationNextProps) {
  return (
    <a
      {...props}
      aria-label="Next page"
      class={cn(
        "flex items-center rounded-md p-1 text-foreground hover:text-primary",
        className
      )}
    >
      {children ?? (
        <>
          {label}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            class="size-6"
          >
            <path
              fill-rule="evenodd"
              d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
              clip-rule="evenodd"
            />
          </svg>
        </>
      )}
    </a>
  );
}

/* ----------------------------------------
   PAGINATION ELLIPSIS
---------------------------------------- */

export type PaginationEllipsisProps = NativeProps<"span">;

export function PaginationEllipsis({
  class: className,
  ...props
}: PaginationEllipsisProps) {
  return (
    <span
      {...props}
      aria-label="More pages"
      class={cn(
        "flex size-6 items-center justify-center text-muted-foreground",
        className
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        aria-hidden="true"
        stroke="currentColor"
        class="size-6"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
        />
      </svg>
    </span>
  );
}
