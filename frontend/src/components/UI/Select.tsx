/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (e: Event) => void;
}

export class Select extends Component {
  private props: SelectProps;

  constructor(props: SelectProps) {
    super();
    this.props = props;
  }

  render(): HTMLElement {
    const { options, value, placeholder, disabled, className = "", onChange } = this.props;

    const classes = ["select", className].filter(Boolean).join(" ");

    this.element = (
      <select
        className={classes}
        value={value}
        disabled={disabled}
        onChange={onChange}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    ) as HTMLSelectElement;

    return this.element;
  }

  getValue(): string {
    return (this.element as HTMLSelectElement)?.value || "";
  }

  setValue(value: string): void {
    if (this.element) {
      (this.element as HTMLSelectElement).value = value;
    }
  }
}

