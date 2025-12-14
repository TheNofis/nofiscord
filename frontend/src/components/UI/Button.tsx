/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: (e: MouseEvent) => void;
  className?: string;
  children: string | HTMLElement | (string | HTMLElement)[];
}

export class Button extends Component {
  private props: ButtonProps;

  constructor(props: ButtonProps) {
    super();
    this.props = {
      variant: "primary",
      size: "md",
      type: "button",
      disabled: false,
      ...props,
    };
  }

  render(): HTMLElement {
    const { variant, size, type, disabled, onClick, className = "", children } = this.props;
    
    const classes = [
      "btn",
      `btn-${variant}`,
      `btn-${size}`,
      className,
    ].filter(Boolean).join(" ");

    this.element = (
      <button
        className={classes}
        type={type}
        disabled={disabled}
        onClick={onClick}
      >
        {children}
      </button>
    ) as HTMLButtonElement;

    return this.element;
  }

  setDisabled(disabled: boolean): void {
    this.props.disabled = disabled;
    if (this.element) {
      (this.element as HTMLButtonElement).disabled = disabled;
    }
  }
}

