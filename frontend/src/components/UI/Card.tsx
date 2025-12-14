/** @jsx jsx */
import { jsx } from "../../utils/jsx";
import { Component } from "../../core/Component";

export interface CardProps {
  className?: string;
  children: HTMLElement | HTMLElement[] | (string | HTMLElement)[];
}

export class Card extends Component {
  private props: CardProps;

  constructor(props: CardProps) {
    super();
    this.props = props;
  }

  render(): HTMLElement {
    const { className = "", children } = this.props;

    this.element = (
      <div className={`card ${className}`.trim()}>
        {children}
      </div>
    ) as HTMLElement;

    return this.element;
  }
}

