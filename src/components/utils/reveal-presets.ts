import type {
  RevealAnimationName,
  RevealKeyframe,
  RevealPresetDefinition,
} from "./reveal-types";

export type RevealPresetOptions = {
  distance: number;
  scale: number;
  opacity: number;
  blur: number;
  rotation: number;
  direction?: "up" | "down" | "left" | "right";
};

export function revealPreset(
  name: RevealAnimationName,
  options: RevealPresetOptions,
): RevealPresetDefinition {
  const visible: RevealKeyframe = {
    opacity: 1,
    transform: "none",
    filter: "blur(0)",
  };
  const noRotation = "rotate(0)";

  if (name === "none") {
    return { from: {}, to: {} };
  }

  const movement = {
    up: `translateY(${options.distance}px)`,
    down: `translateY(-${options.distance}px)`,
    left: `translateX(${options.distance}px)`,
    right: `translateX(-${options.distance}px)`,
  };

  const direction = options.direction;
  const fadeDirection = direction
    ? movement[direction]
    : name === "fade-up"
      ? movement.up
      : name === "fade-down"
        ? movement.down
        : name === "fade-left"
          ? movement.left
          : name === "fade-right"
            ? movement.right
            : "none";

  if (name === "fade") {
    return { from: { opacity: options.opacity }, to: { opacity: 1 } };
  }

  if (name.startsWith("fade-") || name === "fade") {
    return {
      from: { opacity: options.opacity, transform: fadeDirection },
      to: visible,
    };
  }

  if (name === "zoom-in") {
    return {
      from: { opacity: options.opacity, transform: `scale(${options.scale})` },
      to: visible,
    };
  }

  if (name === "zoom-out") {
    return {
      from: { opacity: options.opacity, transform: "scale(1.12)" },
      to: visible,
    };
  }

  if (name === "zoom-up") {
    return {
      from: {
        opacity: options.opacity,
        transform: `translateY(${options.distance}px) scale(${options.scale})`,
      },
      to: visible,
    };
  }

  if (name === "zoom-down") {
    return {
      from: {
        opacity: options.opacity,
        transform: `translateY(-${options.distance}px) scale(${options.scale})`,
      },
      to: visible,
    };
  }

  if (name.startsWith("slide-")) {
    const presetDirection =
      name === "slide-up"
        ? "up"
        : name === "slide-down"
          ? "down"
          : name === "slide-left"
            ? "left"
            : "right";
    const slideDirection = direction ?? presetDirection;
    return {
      from: { transform: movement[slideDirection] },
      to: visible,
    };
  }

  if (name === "blur") {
    return {
      from: { opacity: options.opacity, filter: `blur(${options.blur}px)` },
      to: visible,
    };
  }

  if (name === "blur-up") {
    return {
      from: {
        opacity: options.opacity,
        transform: movement.up,
        filter: `blur(${options.blur}px)`,
      },
      to: visible,
    };
  }

  if (name === "flip-up") {
    return {
      from: {
        opacity: options.opacity,
        transform: `translateY(${options.distance}px) perspective(800px) rotateX(12deg)`,
      },
      to: visible,
    };
  }

  if (name === "flip-down") {
    return {
      from: {
        opacity: options.opacity,
        transform: `translateY(-${options.distance}px) perspective(800px) rotateX(-12deg)`,
      },
      to: visible,
    };
  }

  if (name === "rotate") {
    return {
      from: {
        opacity: options.opacity,
        transform: `rotate(${options.rotation}deg)`,
      },
      to: { ...visible, transform: noRotation },
    };
  }

  if (name === "rotate-up") {
    return {
      from: {
        opacity: options.opacity,
        transform: `translateY(${options.distance}px) rotate(${options.rotation}deg)`,
      },
      to: visible,
    };
  }

  if (name === "rotate-down") {
    return {
      from: {
        opacity: options.opacity,
        transform: `translateY(-${options.distance}px) rotate(${options.rotation}deg)`,
      },
      to: visible,
    };
  }

  return { from: {}, to: {} };
}
