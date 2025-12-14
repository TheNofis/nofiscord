/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export interface InputProps {
  type?: string;
  name?: string;
  placeholder?: string;
  value?: string;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  min?: string | number;
  className?: string;
  onInput?: (e: Event) => void;
  onChange?: (e: Event) => void;
  onFocus?: (e: Event) => void;
  onBlur?: (e: Event) => void;
}

export class Input extends Component {
  private props: InputProps;

  constructor(props: InputProps = {}) {
    super();
    this.props = {
      type: "text",
      ...props,
    };
  }

  render(): HTMLElement {
    const {
      type,
      name,
      placeholder,
      value,
      required,
      disabled,
      maxLength,
      min,
      className = "",
      onInput,
      onChange,
      onFocus,
      onBlur,
    } = this.props;

    const classes = ["input", className].filter(Boolean).join(" ");

    this.element = (
      <input
        className={classes}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        required={required}
        disabled={disabled}
        maxLength={maxLength}
        min={min}
        onInput={onInput}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    ) as HTMLInputElement;

    return this.element;
  }

  getValue(): string {
    return (this.element as HTMLInputElement)?.value || "";
  }

  setValue(value: string): void {
    if (this.element) {
      (this.element as HTMLInputElement).value = value;
    }
  }

  focus(): void {
    (this.element as HTMLInputElement)?.focus();
  }
}

