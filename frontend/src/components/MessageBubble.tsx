/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { Avatar } from "./UI/Avatar";
import type { Message } from "../types";

export class MessageBubble extends Component {
  private message: Message;
  private isMine: boolean;
  private onReply?: (messageId: number) => void;
  private showAvatar: boolean = true;

  constructor(
    message: Message,
    isMine: boolean,
    onReply?: (messageId: number) => void,
    showAvatar: boolean = true,
  ) {
    super();
    this.message = message;
    this.isMine = isMine;
    this.onReply = onReply;
    this.showAvatar = showAvatar;
  }

  render(): HTMLElement {
    const username = this.message.sender?.username ?? (this.isMine ? "Вы" : "Собеседник");
    const avatar = new Avatar({ text: username, size: "md" });

    this.element = (
      <div className={`message-wrapper`}>
        <div className={`message-avatar ${!this.showAvatar ? "hidden" : ""}`}>
          {avatar.render()}
        </div>
        <div className="message-content">
          {this.message.replyTo && (
            <div className="message-reply">
              <div className="message-reply-content">
                <div className="message-reply-author">
                  {this.message.replyTo.sender?.username ?? "Пользователь"}
                </div>
                <div className="message-reply-text">
                  {this.message.replyTo.text.length > 50
                    ? this.message.replyTo.text.substring(0, 50) + "..."
                    : this.message.replyTo.text}
                </div>
              </div>
            </div>
          )}
          <div className="message-header">
            <span className="message-author">{username}</span>
            <span className="message-timestamp">
              {new Date(this.message.createdAt).toLocaleTimeString("ru-RU", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            {this.onReply && (
              <button
                className="message-reply-btn"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (this.onReply) {
                    this.onReply(this.message.id);
                  }
                }}
                title="Ответить"
              >
                ↪
              </button>
            )}
          </div>
          <div className="message-text">{this.message.text}</div>
        </div>
      </div>
    ) as HTMLElement;

    return this.element;
  }

  setShowAvatar(show: boolean): void {
    this.showAvatar = show;
  }
}

