import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   STEPS ROOT
---------------------------------------- */

export type StepsProps = NativeProps<"ol"> & {
  orientation?: "vertical" | "horizontal";
};

export function Steps({
  children,
  orientation = "vertical",
  class: className,
  ...props
}: StepsProps) {
  return (
    <ol
      {...props}
      data-orientation={orientation}
      class={cn(
        "group/steps flex",
        orientation === "vertical"
          ? "w-min flex-col gap-14"
          : "w-full items-center gap-2",
        className
      )}
    >
      {children}
    </ol>
  );
}

/* ----------------------------------------
   STEP ITEM
---------------------------------------- */

export type StepProps = NativeProps<"li"> & {
  status?: "completed" | "current" | "upcoming";
  orientation?: "vertical" | "horizontal";
};

export function Step({
  children,
  status = "upcoming",
  orientation = "vertical",
  class: className,
  ...props
}: StepProps) {
  return (
    <li
      {...props}
      data-status={status}
      class={cn(
        "text-sm",
        orientation === "horizontal" ? "flex w-full items-center" : undefined,
        className
      )}
    >
      {children}
    </li>
  );
}

/* ----------------------------------------
   STEP INDICATOR
---------------------------------------- */

export type StepIndicatorProps = NativeProps<"span"> & {
  status?: "completed" | "current" | "upcoming";
  number?: number | string;
};

export function StepIndicator({
  children,
  status = "upcoming",
  number,
  class: className,
  ...props
}: StepIndicatorProps) {
  return (
    <span
      {...props}
      class={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-full border",
        status === "completed"
          ? "border-primary bg-primary text-primary-foreground"
          : undefined,
        status === "current"
          ? "border-primary bg-primary font-bold text-primary-foreground outline-2 outline-offset-2 outline-primary"
          : undefined,
        status === "upcoming"
          ? "border-border bg-muted font-medium text-muted-foreground"
          : undefined,
        className
      )}
    >
      {children ??
        (status === "completed" ? (
          <>
            <svg
              class="size-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="3"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            <span class="sr-only">Completed</span>
          </>
        ) : (
          number
        ))}
    </span>
  );
}

/* ----------------------------------------
   STEP TITLE
---------------------------------------- */

export type StepTitleProps = NativeProps<"span"> & {
  status?: "completed" | "current" | "upcoming";
};

export function StepTitle({
  children,
  status = "upcoming",
  class: className,
  ...props
}: StepTitleProps) {
  return (
    <span
      {...props}
      class={cn(
        "hidden w-max sm:inline",
        status === "completed" ? "text-primary" : undefined,
        status === "current" ? "font-bold text-primary" : undefined,
        status === "upcoming" ? "text-muted-foreground" : undefined,
        className
      )}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------
   STEP CONTENT
---------------------------------------- */

export type StepContentProps = NativeProps<"div">;

export function StepContent({
  children,
  class: className,
  ...props
}: StepContentProps) {
  return (
    <div
      {...props}
      class={cn("flex items-center gap-2", className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   STEP CONNECTOR
---------------------------------------- */

export type StepConnectorProps = NativeProps<"span"> & {
  orientation?: "vertical" | "horizontal";
  status?: "completed" | "current" | "upcoming";
};

export function StepConnector({
  orientation = "vertical",
  status = "upcoming",
  class: className,
  ...props
}: StepConnectorProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      class={cn(
        "block",
        orientation === "vertical"
          ? "absolute bottom-8 left-3 h-10 w-0.5"
          : "h-0.5 w-full",
        status === "completed" || status === "current"
          ? "bg-primary"
          : "bg-border",
        className
      )}
    />
  );
}
