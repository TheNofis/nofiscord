/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export type BadgeVariant = "default" | "success" | "warning" | "error" | "info";

export interface BadgeProps {
  text: string;
  variant?: BadgeVariant;
  className?: string;
  title?: string;
}

export class Badge extends Component {
  private props: BadgeProps;

  constructor(props: BadgeProps) {
    super();
    this.props = {
      variant: "default",
      ...props,
    };
  }

  render(): HTMLElement {
    const { text, variant, className = "", title } = this.props;

    const classes = ["badge", `badge-${variant}`, className].filter(Boolean).join(" ");

    this.element = (
      <span className={classes} title={title}>
        {text}
      </span>
    ) as HTMLElement;

    return this.element;
  }

  setText(text: string): void {
    this.props.text = text;
    if (this.element) {
      this.element.textContent = text;
    }
  }
}

