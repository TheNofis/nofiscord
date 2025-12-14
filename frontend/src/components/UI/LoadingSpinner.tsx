/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  text?: string;
}

export class LoadingSpinner extends Component {
  private props: LoadingSpinnerProps;

  constructor(props: LoadingSpinnerProps = {}) {
    super();
    this.props = {
      size: "md",
      ...props,
    };
  }

  render(): HTMLElement {
    const { size, className = "", text } = this.props;

    const classes = ["loading-spinner", `loading-spinner-${size}`, className].filter(Boolean).join(" ");

    this.element = (
      <div className="loading-container">
        <div className={classes}></div>
        {text && <span className="loading-text">{text}</span>}
      </div>
    ) as HTMLElement;

    return this.element;
  }
}

