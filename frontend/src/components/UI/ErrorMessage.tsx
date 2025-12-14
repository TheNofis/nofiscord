/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export interface ErrorMessageProps {
  message?: string;
  size?: "sm" | "md";
  className?: string;
}

export class ErrorMessage extends Component {
  private props: ErrorMessageProps;

  constructor(props: ErrorMessageProps = {}) {
    super();
    this.props = {
      size: "md",
      ...props,
    };
  }

  render(): HTMLElement {
    const { message, size, className = "" } = this.props;

    const classes = ["error", size === "sm" ? "small" : "", className].filter(Boolean).join(" ");

    this.element = (
      <div className={classes}>
        {message || ""}
      </div>
    ) as HTMLElement;

    return this.element;
  }

  setMessage(message: string | undefined): void {
    this.props.message = message;
    if (this.element) {
      this.element.textContent = message || "";
    }
  }

  clear(): void {
    this.setMessage(undefined);
  }
}

