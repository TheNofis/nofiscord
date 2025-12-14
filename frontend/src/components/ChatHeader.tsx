/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";

export class ChatHeader extends Component {
  constructor() {
    super();
  }

  render(): HTMLElement {
    if (!this.element) {
      this.element = (
        <div className="chat-header">
          <div className="chat-header-title">Чат</div>
        </div>
      ) as HTMLElement;
    }
    return this.element;
  }
}

