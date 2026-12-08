import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   COUNTER ROOT
---------------------------------------- */

export type CounterProps = NativeProps<"div"> & {
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  decimalPoints?: number;
};

export function Counter({
  children,
  defaultValue = 1,
  min = 0,
  max = 10,
  step = 1,
  decimalPoints = 0,
  class: className,
  attrs,
  ...props
}: CounterProps) {
  return (
    <div
      {...props}
      attrs={mergeAttrs(attrs, {
        "x-data": `{ currentVal: ${defaultValue}, minVal: ${min}, maxVal: ${max}, decimalPoints: ${decimalPoints}, incrementAmount: ${step} }`,
        "x-on:dblclick.prevent": "",
      })}
      class={cn("flex flex-col gap-1", className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   COUNTER LABEL
---------------------------------------- */

export type CounterLabelProps = NativeProps<"label">;

export function CounterLabel({
  children,
  class: className,
  ...props
}: CounterLabelProps) {
  return (
    <label
      {...props}
      class={cn("pl-1 text-sm text-muted-foreground", className)}
    >
      {children}
    </label>
  );
}

/* ----------------------------------------
   COUNTER CONTROL
---------------------------------------- */

export type CounterControlProps = NativeProps<"div">;

export function CounterControl({
  children,
  class: className,
  ...props
}: CounterControlProps) {
  return (
    <div
      {...props}
      class={cn("flex items-center", className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   COUNTER BUTTON
---------------------------------------- */

export type CounterButtonProps = NativeProps<"button"> & {
  action: "increment" | "decrement";
};

export function CounterButton({
  children,
  action,
  class: className,
  attrs,
  ...props
}: CounterButtonProps) {
  const isIncrement = action === "increment";

  return (
    <button
      {...props}
      type="button"
      aria-label={isIncrement ? "Add" : "Subtract"}
      attrs={mergeAttrs(attrs, {
        "x-on:click": isIncrement
          ? "currentVal = Math.min(maxVal, currentVal + incrementAmount)"
          : "currentVal = Math.max(minVal, currentVal - incrementAmount)",
        "x-bind:disabled": isIncrement
          ? "currentVal >= maxVal"
          : "currentVal <= minVal",
      })}
      class={cn(
        "flex h-10 items-center justify-center border border-border bg-muted px-4 py-2 text-foreground",
        "hover:opacity-75 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "active:opacity-100 active:outline-offset-0 disabled:pointer-events-none disabled:opacity-40",
        isIncrement ? "rounded-r-md" : "rounded-l-md",
        className
      )}
    >
      {children ??
        (isIncrement ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
            stroke="currentColor"
            fill="none"
            stroke-width="2"
            class="size-4"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
            stroke="currentColor"
            fill="none"
            stroke-width="2"
            class="size-4"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19.5 12h-15"
            />
          </svg>
        ))}
    </button>
  );
}

/* ----------------------------------------
   COUNTER INPUT
---------------------------------------- */

export type CounterInputProps = NativeProps<"input">;

export function CounterInput({
  class: className,
  attrs,
  ...props
}: CounterInputProps) {
  return (
    <input
      {...props}
      type="text"
      readonly
      inputmode="none"
      attrs={mergeAttrs(attrs, {
        "x-bind:value": "currentVal.toFixed(decimalPoints)",
        "aria-live": "polite",
      })}
      class={cn(
        "h-10 w-20 border-y border-border bg-muted/50 text-center text-foreground",
        "focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-ring",
        className
      )}
    />
  );
}
