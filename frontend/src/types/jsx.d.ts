import { JSXChild } from "../utils/jsx";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: {
        className?: string;
        class?: string;
        style?: Partial<CSSStyleDeclaration> | string;
        [key: string]: string | number | boolean | ((e: Event) => void) | JSXChild | JSXChild[] | undefined;
      };
    }
  }
}

export {};

