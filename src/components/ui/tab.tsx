import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";

/* ----------------------------------------
   TABS ROOT
---------------------------------------- */

export type TabsProps = NativeProps<"div"> & {
  defaultValue: string;
};

export function Tabs({
  children,
  defaultValue,
  class: className,
  attrs,
  ...props
}: TabsProps) {
  return (
    <div
      {...props}
      attrs={mergeAttrs(attrs, {
        "x-data": `{ selectedTab: '${defaultValue}' }`,
      })}
      class={cn("w-full", className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   TABS LIST
---------------------------------------- */

export type TabsListProps = NativeProps<"div">;

export function TabsList({
  children,
  class: className,
  attrs,
  ...props
}: TabsListProps) {
  return (
    <div
      {...props}
      role="tablist"
      attrs={mergeAttrs(attrs, {
        "x-on:keydown.right.prevent": "$focus.wrap().next()",
        "x-on:keydown.left.prevent": "$focus.wrap().previous()",
      })}
      class={cn(
        "flex gap-2 overflow-x-auto border-b border-border",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   TAB TRIGGER
---------------------------------------- */

export type TabsTriggerProps = NativeProps<"button"> & {
  value: string;
};

export function TabsTrigger({
  children,
  value,
  class: className,
  attrs,
  ...props
}: TabsTriggerProps) {
  return (
    <button
      {...props}
      type="button"
      role="tab"
      aria-controls={`tabpanel-${value}`}
      attrs={mergeAttrs(attrs, {
        "x-on:click": `selectedTab = '${value}'`,
        "x-bind:aria-selected": `selectedTab === '${value}'`,
        "x-bind:tabindex": `selectedTab === '${value}' ? '0' : '-1'`,
        "x-bind:class": `selectedTab === '${value}' ? 'font-bold text-primary border-b-2 border-primary' : 'text-muted-foreground font-medium hover:border-b-2 hover:border-b-border hover:text-foreground'`,
      })}
      class={cn(
        "flex h-min shrink-0 items-center gap-2 border-b-2 border-transparent px-4 py-2 text-sm",
        className
      )}
    >
      {children}
    </button>
  );
}

/* ----------------------------------------
   TAB BADGE
---------------------------------------- */

export type TabsBadgeProps = NativeProps<"span"> & {
  value?: string | number;
};

export function TabsBadge({
  children,
  class: className,
  ...props
}: TabsBadgeProps) {
  return (
    <span
      {...props}
      class={cn(
        "rounded-full border border-border bg-muted px-1 text-xs font-medium text-muted-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------
   TABS CONTENT
---------------------------------------- */

export type TabsContentProps = NativeProps<"div"> & {
  value: string;
};

export function TabsContent({
  children,
  value,
  class: className,
  attrs,
  ...props
}: TabsContentProps) {
  return (
    <div
      {...props}
      id={`tabpanel-${value}`}
      role="tabpanel"
      attrs={mergeAttrs(attrs, {
        "x-cloak": "",
        "x-show": `selectedTab === '${value}'`,
        "x-bind:aria-hidden": `selectedTab !== '${value}'`,
        "tabindex": "0",
      })}
      class={cn(
        "px-2 py-4 text-foreground",
        className
      )}
    >
      {children}
    </div>
  );
}
