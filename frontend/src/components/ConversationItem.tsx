/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { Avatar } from "./UI/Avatar";
import type { Conversation, UserStatus } from "../types";
import { getStatusEmoji, getStatusText } from "../utils/statusUtils";

export class ConversationItem extends Component {
  private conversation: Conversation;
  private isActive: boolean;
  private onClick?: (userId: number) => void;

  constructor(
    conversation: Conversation,
    isActive: boolean,
    onClick?: (userId: number) => void,
  ) {
    super();
    this.conversation = conversation;
    this.isActive = isActive;
    this.onClick = onClick;
  }

  render(): HTMLElement {
    const status = this.conversation.user.status || "OFFLINE";
    const statusEmoji = getStatusEmoji(status as UserStatus);
    const statusText = getStatusText(status as UserStatus);
    const avatar = new Avatar({ text: this.conversation.user.username, size: "md" });
    const preview = this.conversation.lastMessage?.text ?? "";
    const previewText = preview.length > 50 ? preview.substring(0, 50) + "..." : preview;

    this.element = (
      <button
        className={`conversation ${this.isActive ? "active" : ""}`}
        data-user-id={String(this.conversation.user.id)}
        onClick={() => this.onClick?.(this.conversation.user.id)}
      >
        <div className="conversation-avatar">{avatar.render()}</div>
        <div className="conversation-info">
          <div className="conversation-header">
            <div className="name">{this.conversation.user.username}</div>
            <div className={`status-badge status-badge-${status.toLowerCase()}`} title={statusText}>
              <span className="status-indicator"></span>
            </div>
          </div>
          {preview && (
            <div className="preview">{previewText}</div>
          )}
        </div>
      </button>
    ) as HTMLButtonElement;

    return this.element;
  }

  updateActive(isActive: boolean): void {
    this.isActive = isActive;
    if (this.element) {
      if (isActive) {
        this.element.classList.add("active");
      } else {
        this.element.classList.remove("active");
      }
    }
  }
}

