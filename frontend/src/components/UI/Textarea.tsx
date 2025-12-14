/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export interface TextareaProps {
  name?: string;
  placeholder?: string;
  value?: string;
  rows?: number;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  className?: string;
  onInput?: (e: Event) => void;
  onChange?: (e: Event) => void;
  onFocus?: (e: Event) => void;
  onBlur?: (e: Event) => void;
  onKeyDown?: (e: KeyboardEvent) => void;
}

export class Textarea extends Component {
  private props: TextareaProps;

  constructor(props: TextareaProps = {}) {
    super();
    this.props = {
      rows: 2,
      ...props,
    };
  }

  render(): HTMLElement {
    const {
      name,
      placeholder,
      value,
      rows,
      required,
      disabled,
      maxLength,
      className = "",
      onInput,
      onChange,
      onFocus,
      onBlur,
      onKeyDown,
    } = this.props;

    const classes = ["input", className].filter(Boolean).join(" ");

    this.element = (
      <textarea
        className={classes}
        name={name}
        placeholder={placeholder}
        value={value}
        rows={rows}
        required={required}
        disabled={disabled}
        maxLength={maxLength}
        onInput={onInput}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
      />
    ) as HTMLTextAreaElement;

    return this.element;
  }

  getValue(): string {
    return (this.element as HTMLTextAreaElement)?.value || "";
  }

  setValue(value: string): void {
    if (this.element) {
      (this.element as HTMLTextAreaElement).value = value;
    }
  }

  focus(): void {
    (this.element as HTMLTextAreaElement)?.focus();
  }
}

