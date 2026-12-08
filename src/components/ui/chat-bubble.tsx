import { Html } from "@elysia/html";
import { cn, type NativeProps } from "../utils";

/* ----------------------------------------
   CHAT
---------------------------------------- */

export type ChatProps = NativeProps<"div">;

export function Chat({
  children,
  class: className,
  ...props
}: ChatProps) {
  return (
    <div
      {...props}
      class={cn("flex w-full flex-col gap-4", className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   CHAT MESSAGE
---------------------------------------- */

export type ChatMessageProps = NativeProps<"div"> & {
  align?: "start" | "end";
};

export function ChatMessage({
  children,
  align = "start",
  class: className,
  ...props
}: ChatMessageProps) {
  return (
    <div
      {...props}
      class={cn(
        "flex items-end gap-2",
        align === "end" ? "justify-end" : "justify-start",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   CHAT AVATAR
---------------------------------------- */

export type ChatAvatarProps = NativeProps<"img">;

export function ChatAvatar({
  class: className,
  ...props
}: ChatAvatarProps) {
  return (
    <img
      {...props}
      alt={props.alt ?? "Chat participant"}
      class={cn(
        "size-8 shrink-0 rounded-full border border-border object-cover",
        className
      )}
    />
  );
}

/* ----------------------------------------
   CHAT AVATAR FALLBACK
---------------------------------------- */

export type ChatAvatarFallbackProps = NativeProps<"span">;

export function ChatAvatarFallback({
  children,
  class: className,
  ...props
}: ChatAvatarFallbackProps) {
  return (
    <span
      {...props}
      class={cn(
        "flex size-8 shrink-0 items-center justify-center",
        "overflow-hidden rounded-full border border-border",
        "bg-muted text-xs font-bold tracking-wider text-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------
   CHAT BUBBLE
---------------------------------------- */

export type ChatBubbleProps = NativeProps<"div"> & {
  variant?: "received" | "sent";
};

export function ChatBubble({
  children,
  variant = "received",
  class: className,
  ...props
}: ChatBubbleProps) {
  return (
    <div
      {...props}
      class={cn(
        "flex max-w-[70%] flex-col gap-2 p-4 md:max-w-[60%]",
        variant === "received"
          ? [
              "mr-auto rounded-r-(--radius) rounded-tl-(--radius)",
              "bg-muted text-foreground",
            ]
          : [
              "ml-auto rounded-l-(--radius) rounded-tr-(--radius)",
              "bg-primary text-primary-foreground",
            ],
        className
      )}
    >
      {children}
    </div>
  );
}


/* ----------------------------------------
   CHAT SENDER
---------------------------------------- */

export type ChatSenderProps = NativeProps<"span">;

export function ChatSender({
  children,
  class: className,
  ...props
}: ChatSenderProps) {
  return (
    <span
      {...props}
      class={cn("font-semibold text-foreground", className)}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------
   CHAT MESSAGE CONTENT
---------------------------------------- */

export type ChatContentProps = NativeProps<"div">;

export function ChatContent({
  children,
  class: className,
  ...props
}: ChatContentProps) {
  return (
    <div
      {...props}
      class={cn("text-sm", className)}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------
   CHAT TIMESTAMP
---------------------------------------- */

export type ChatTimestampProps = NativeProps<"span">;

export function ChatTimestamp({
  children,
  class: className,
  ...props
}: ChatTimestampProps) {
  return (
    <span
      {...props}
      class={cn("ml-auto text-xs opacity-75", className)}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------
   CHAT TYPING INDICATOR
---------------------------------------- */

export type ChatTypingProps = NativeProps<"div">;

export function ChatTyping({
  class: className,
  ...props
}: ChatTypingProps) {
  return (
    <div
      {...props}
      role="status"
      aria-label="Typing"
      class={cn("flex items-center gap-1", className)}
    >
      <span class="size-1.5 animate-bounce rounded-full bg-current [animation-duration:1s]" />
      <span class="size-1.5 animate-bounce rounded-full bg-current [animation-duration:0.5s]" />
      <span class="size-1.5 animate-bounce rounded-full bg-current [animation-duration:1s]" />
    </div>
  );
}
