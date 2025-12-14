/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export interface FieldProps {
  label?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: HTMLElement;
}

export class Field extends Component {
  private props: FieldProps;

  constructor(props: FieldProps) {
    super();
    this.props = {
      ...props,
    };
  }

  render(): HTMLElement {
    const { label, error, required, className = "", children } = this.props;

    this.element = (
      <div className={`field ${className}`.trim()}>
        {label && (
          <label>
            {label}
            {required && <span className="required">*</span>}
          </label>
        )}
        {children}
        {error && <div className="error small">{error}</div>}
      </div>
    ) as HTMLElement;

    return this.element;
  }

  setError(error: string | undefined): void {
    this.props.error = error;
    const errorEl = this.querySelector<HTMLElement>(".error");
    if (errorEl) {
      errorEl.textContent = error || "";
      errorEl.style.display = error ? "block" : "none";
    }
  }
}

