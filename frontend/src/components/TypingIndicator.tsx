/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";

export class TypingIndicator extends Component {
  private isTyping: boolean = false;

  render(): HTMLElement {
    if (!this.element) {
      this.element = (
        <div className="typing muted" style={{ display: "none" }}></div>
      ) as HTMLElement;
    }
    return this.element;
  }

  show(): void {
    this.isTyping = true;
    if (this.element) {
      this.element.textContent = "Собеседник печатает...";
      this.element.style.display = "block";
    }
  }

  hide(): void {
    this.isTyping = false;
    if (this.element) {
      this.element.textContent = "";
      this.element.style.display = "none";
    }
  }

  isVisible(): boolean {
    return this.isTyping;
  }
}

