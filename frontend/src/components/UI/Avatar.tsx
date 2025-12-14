/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export interface AvatarProps {
  text: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export class Avatar extends Component {
  private props: AvatarProps;

  constructor(props: AvatarProps) {
    super();
    this.props = {
      size: "md",
      ...props,
    };
  }

  render(): HTMLElement {
    const { text, size, className = "" } = this.props;
    const firstLetter = text?.[0]?.toUpperCase() || "?";

    const classes = ["avatar", `avatar-${size}`, className].filter(Boolean).join(" ");

    this.element = (
      <div className={classes}>
        {firstLetter}
      </div>
    ) as HTMLElement;

    return this.element;
  }

  setText(text: string): void {
    this.props.text = text;
    if (this.element) {
      this.element.textContent = text?.[0]?.toUpperCase() || "?";
    }
  }
}

