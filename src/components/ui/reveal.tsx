import { Html } from "@elysia/html";
import { cn, mergeAttrs, type NativeProps } from "../utils";
import type {
  RevealAnimationName,
  RevealDefaults,
  RevealDirection,
  RevealKeyframe,
  RevealReducedMotion,
  RevealTrigger,
} from "../utils/reveal-types";
import { revealPreset } from "../utils/reveal-presets";

export type RevealProps = NativeProps<"div"> &
  RevealDefaults & {
    from?: RevealKeyframe;
    to?: RevealKeyframe;
    disabled?: boolean;
    rotation?: number;
  };

export function Reveal({
  children,
  class: className,
  animation = "fade",
  duration,
  delay,
  distance,
  threshold,
  once,
  disabled = false,
  easing,
  direction,
  scale,
  opacity,
  blur,
  rootMargin,
  trigger,
  reducedMotion,
  from,
  to,
  rotation,
  attrs,
  style: styleProp,
  ...props
}: RevealProps) {
  if (disabled) {
    return (
      <div {...props} class={cn(className)}>
        {children}
      </div>
    );
  }

  const thresholdModifier = (() => {
    const value = Math.min(1, Math.max(0, threshold ?? 0.15));
    if (value === 1) return "threshold.100";
    if (value === 0) return "threshold.0";
    return `threshold.${Math.round(value * 100)}`;
  })();

  const rootMarginValues = (rootMargin ?? "0px")
    .trim()
    .split(/\s+/)
    .slice(0, 4);
  const rootMarginModifiers = rootMarginValues.join(".");
  const enterName = once === false
    ? `x-intersect:enter.${thresholdModifier}.margin.${rootMarginModifiers}`
    : `x-intersect:enter.once.${thresholdModifier}.margin.${rootMarginModifiers}`;
  const leaveName = `x-intersect:leave.${thresholdModifier}.margin.${rootMarginModifiers}`;
  const intersectAttrs: Record<string, string> = {};

  if (trigger !== "leave") {
    intersectAttrs[enterName] = "enter()";
  }
  if (trigger === "leave" || trigger === "both" || once === false) {
    intersectAttrs[leaveName] = "leave()";
  }

  const options = {
    animation,
    duration,
    delay,
    distance,
    threshold,
    once,
    easing,
    direction,
    scale,
    opacity,
    blur,
    rootMargin,
    trigger,
    reducedMotion,
    rotation,
    from,
    to,
  };

  const preset = revealPreset(animation, {
    distance: distance ?? 32,
    scale: scale ?? 0.95,
    opacity: opacity ?? 0,
    blur: blur ?? 8,
    rotation: rotation ?? 10,
    direction,
  });
  const initialKeyframe =
    trigger === "leave"
      ? { ...preset.to, ...to }
      : { ...preset.from, ...from };
  const initialStyle = Object.entries(initialKeyframe)
    .map(([property, value]) => {
      const cssProperty =
        property === "transformOrigin"
          ? "transform-origin"
          : property.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
      return `${cssProperty}:${String(value)}`;
    })
    .join(";");
  const existingStyle =
    typeof styleProp === "string"
      ? styleProp
      : styleProp && typeof styleProp === "object"
        ? Object.entries(styleProp as Record<string, string | number>)
            .map(([property, value]) =>
              `${property.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`)}:${String(value)}`
            )
            .join(";")
        : "";
  const revealStyle = [existingStyle, initialStyle].filter(Boolean).join(";");

  return (
    <div
      {...props}
      style={revealStyle}
      data-reveal
      data-reveal-pending
      class={cn("reveal-pending", className)}
      attrs={mergeAttrs(attrs, {
        "x-data": `reveal(${JSON.stringify(options)})`,
        ...intersectAttrs,
      })}
    >
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
      </noscript>
      {children}
    </div>
  );
}

export type RevealProviderProps = NativeProps<"div"> & {
  defaults: RevealDefaults;
};

export function RevealProvider({
  children,
  defaults,
  class: className,
  attrs,
  ...props
}: RevealProviderProps) {
  return (
    <div
      {...props}
      data-reveal-provider
      data-reveal-defaults={JSON.stringify(defaults)}
      class={cn("contents", className)}
      attrs={attrs}
    >
      {children}
    </div>
  );
}

export type RevealGroupProps = NativeProps<"div"> & {
  stagger?: number;
  delay?: number;
  reverse?: boolean;
  maxStaggerDelay?: number;
};

export function RevealGroup({
  children,
  stagger = 100,
  delay = 0,
  reverse = false,
  maxStaggerDelay = 1000,
  class: className,
  attrs,
  ...props
}: RevealGroupProps) {
  return (
    <div
      {...props}
      data-reveal-group
      data-reveal-stagger={stagger}
      data-reveal-delay={delay}
      data-reveal-reverse={reverse ? "true" : "false"}
      data-reveal-max-delay={maxStaggerDelay}
      class={cn(className)}
      attrs={attrs}
    >
      {children}
    </div>
  );
}

export type {
  RevealAnimationName,
  RevealDefaults,
  RevealDirection,
  RevealKeyframe,
  RevealReducedMotion,
  RevealTrigger,
} from "../utils/reveal-types";

export { revealAnimationNames } from "../utils/reveal-types";
