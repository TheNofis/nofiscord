type JSXChild = HTMLElement | string | number | null | undefined | boolean;
type JSXProps = {
  className?: string;
  class?: string;
  [key: string]: string | number | boolean | ((e: Event) => void) | JSXChild | JSXChild[] | undefined;
};

export function jsx(
  tag: string | ((props: JSXProps) => HTMLElement),
  props: JSXProps | null,
  ...children: JSXChild[]
): HTMLElement {
  if (typeof tag === "function") {
    return tag({ ...props, children });
  }

  const element = document.createElement(tag);
  
  if (props) {
    Object.entries(props).forEach(([key, value]) => {
      if (key === "children" || value === undefined || value === null) return;
      
      if (key === "className" || key === "class") {
        element.className = String(value);
      } else if (key === "style" && typeof value === "object" && value !== null) {
        Object.assign((element as HTMLElement).style, value);
      } else if (key.startsWith("on") && typeof value === "function") {
        const eventName = key.slice(2).toLowerCase();
        element.addEventListener(eventName, value as EventListener);
      } else if (typeof value === "boolean") {
        if (value) {
          element.setAttribute(key, "");
        }
      } else {
        element.setAttribute(key, String(value));
      }
    });
  }

  children.forEach((child) => {
    if (child === null || child === undefined || child === false) return;
    if (typeof child === "string" || typeof child === "number") {
      element.appendChild(document.createTextNode(String(child)));
    } else if (Array.isArray(child)) {
      child.forEach((c) => {
        if (c === null || c === undefined || c === false) return;
        if (typeof c === "string" || typeof c === "number") {
          element.appendChild(document.createTextNode(String(c)));
        } else {
          element.appendChild(c);
        }
      });
    } else {
      element.appendChild(child);
    }
  });

  return element;
}

export function Fragment(props: { children?: JSXChild | JSXChild[] }): DocumentFragment {
  const fragment = document.createDocumentFragment();
  const children = Array.isArray(props.children) ? props.children : [props.children];
  children.forEach((child) => {
    if (child === null || child === undefined || child === false) return;
    if (typeof child === "string" || typeof child === "number") {
      fragment.appendChild(document.createTextNode(String(child)));
    } else if (Array.isArray(child)) {
      child.forEach((c) => {
        if (c === null || c === undefined || c === false) return;
        if (typeof c === "string" || typeof c === "number") {
          fragment.appendChild(document.createTextNode(String(c)));
        } else {
          fragment.appendChild(c);
        }
      });
    } else {
      fragment.appendChild(child);
    }
  });
  return fragment;
}

