import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   ACCORDION
---------------------------------------- */

export type AccordionProps = NativeProps<"div"> & {
  defaultValue?: string;
};

export function Accordion({
  children,
  class: className,
  defaultValue = "",
  attrs,
  ...props
}: AccordionProps) {
  return (
    <div
      {...props}
      class={cn(
        "w-full divide-y divide-border overflow-hidden rounded-(--radius)",
        "border border-border bg-card text-card-foreground",
        className
      )}
      attrs={mergeAttrs(attrs, {
        "x-data": `{ selectedAccordionItem: ${JSON.stringify(defaultValue)} }`,
      })}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   ACCORDION ITEM
---------------------------------------- */

export type AccordionItemProps = NativeProps<"div"> & {
  value: string;
};

export function AccordionItem({
  children,
  class: className,
  ...props
}: AccordionItemProps) {
  return (
    <div
      {...props}
      class={cn(className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   ACCORDION TRIGGER
---------------------------------------- */

export type AccordionTriggerProps = NativeProps<"button"> & {
  value: string;
  contentId?: string;
};

export function AccordionTrigger({
  children,
  value,
  contentId,
  class: className,
  attrs,
  ...props
}: AccordionTriggerProps) {
  const valueExpression = JSON.stringify(value);
  const panelId = contentId ?? `accordion-content-${value}`;
  const triggerId = `accordion-trigger-${value}`;

  return (
    <button
      {...props}
      id={triggerId}
      type="button"
      class={cn(
        "flex w-full items-center justify-between gap-4",
        "bg-muted/40 p-4 text-left",
        "hover:bg-muted/70 focus-visible:bg-muted/70",
        "focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2",
        "focus-visible:outline-ring",
        className
      )}
      aria-controls={panelId}
      attrs={mergeAttrs(attrs, {
        "x-on:click": `selectedAccordionItem = ${valueExpression}`,
        "x-bind:class": `selectedAccordionItem === ${valueExpression}
          ? 'font-semibold text-foreground'
          : 'font-medium text-muted-foreground'`,
        "x-bind:aria-expanded": `selectedAccordionItem === ${valueExpression} ? 'true' : 'false'`,
      })}
    >
      {children}

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-5 shrink-0 transition-transform"
        aria-hidden="true"
        attrs={{
          "x-bind:class": `selectedAccordionItem === ${valueExpression} ? 'rotate-180' : ''`,
        }}
      >
        <path d="m19.5 8.25-7.5 7.5-7.5-7.5" />
      </svg>
    </button>
  );
}

/* ----------------------------------------
   ACCORDION CONTENT
---------------------------------------- */

export type AccordionContentProps = NativeProps<"div"> & {
  value: string;
  triggerId?: string;
};

export function AccordionContent({
  children,
  value,
  triggerId,
  class: className,
  attrs,
  ...props
}: AccordionContentProps) {
  const valueExpression = JSON.stringify(value);
  const panelId = `accordion-content-${value}`;
  const buttonId = triggerId ?? `accordion-trigger-${value}`;

  return (
    <div
      {...props}
      id={panelId}
      role="region"
      aria-labelledby={buttonId}
      class={cn(className)}
      attrs={mergeAttrs(attrs, {
        "x-cloak": "",
        "x-show": `selectedAccordionItem === ${valueExpression}`,
        "x-collapse": "",
      })}
    >
      <div class="p-4 text-sm text-pretty sm:text-base">
        {children}
      </div>
    </div>
  );
}
