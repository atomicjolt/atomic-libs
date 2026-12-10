import { Argument } from "classnames";

type RenderProp<Type, RenderProps> = Type | ((props: RenderProps) => Type);

export type RenderClassName<T> = RenderProp<Argument | Argument[], T>;
export type RenderStyle<T> = RenderProp<React.CSSProperties, T>;
export type RenderChildren<T> = RenderProp<React.ReactNode, T>;

export interface RenderStyleProps<T extends object> {
  className?: RenderClassName<T>;
  style?: RenderStyle<T>;
}

export interface RenderBaseProps<T extends object> extends RenderStyleProps<T> {
  children?: RenderChildren<T>;
}

/**
 * The HTML attributes of the element a component renders, without the ones
 * the component handles itself. Pass the element's own attributes type as
 * the second parameter for elements that have more, such as
 * `React.InputHTMLAttributes<HTMLInputElement>`.
 */
export type ElementWrapper<
  T extends HTMLElement,
  Attributes extends React.HTMLAttributes<T> = React.HTMLAttributes<T>
> = Omit<Attributes, "children" | "className" | "style">;
