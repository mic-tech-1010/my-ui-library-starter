export type Children = {
  children?: JSX.Element | JSX.Element[];
};

export type NativeProps<Tag extends keyof JSX.IntrinsicElements> =
  Omit<JSX.IntrinsicElements[Tag], "children"> &
  Children;

export type ClassValue = JSX.IntrinsicElements["div"]["class"];
