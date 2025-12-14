/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { Textarea } from "./UI/Textarea";
import { Button } from "./UI/Button";
import { ErrorMessage } from "./UI/ErrorMessage";
import type { Message } from "../types";

export class MessageComposer extends Component {
  private maxLength: number = 1000;
  private onSubmit?: (text: string, replyToId?: number | null) => Promise<void>;
  private onTyping?: () => void;
  private onStopTyping?: () => void;
  private replyToMessage: Message | null = null;
  private textarea!: Textarea;
  private submitButton!: Button;
  private errorMessage!: ErrorMessage;
  private charCountElement: HTMLElement | null = null;

  constructor(
    onSubmit?: (text: string, replyToId?: number | null) => Promise<void>,
    onTyping?: () => void,
    onStopTyping?: () => void,
  ) {
    super();
    this.onSubmit = onSubmit;
    this.onTyping = onTyping;
    this.onStopTyping = onStopTyping;
  }

  render(): HTMLElement {
    if (!this.element) {
      this.textarea = new Textarea({
        rows: 2,
        placeholder: `Напишите сообщение... (макс. ${this.maxLength} символов)`,
        maxLength: this.maxLength,
        onInput: () => {
          this.updateCharCount();
          this.onTyping?.();
        },
        onBlur: () => {
          this.onStopTyping?.();
        },
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            const form = this.element as HTMLFormElement;
            form.dispatchEvent(new Event("submit"));
          }
        },
      });

      this.submitButton = new Button({
        variant: "primary",
        type: "submit",
        children: "Отправить",
      });

      this.errorMessage = new ErrorMessage({ size: "sm" });

      const replyPreview = (
        <div className="reply-preview" style={{ display: "none" }}>
          <div className="reply-preview-content">
            <div className="reply-preview-author"></div>
            <div className="reply-preview-text"></div>
          </div>
          <button
            className="reply-preview-close"
            type="button"
            onClick={() => this.clearReply()}
          >
            ×
          </button>
        </div>
      ) as HTMLElement;

      this.element = (
        <form className="composer">
          {replyPreview}
          <div className="composer-input-row">
            {this.textarea.render()}
            {this.submitButton.render()}
          </div>
          {this.errorMessage.render()}
        </form>
      ) as HTMLFormElement;

      this.setupEventListeners();
    }
    this.updateReplyPreview();
    return this.element;
  }

  private updateCharCount(): void {
    if (this.charCountElement) {
      const count = this.textarea.getValue().length;
      const countEl = this.charCountElement.querySelector<HTMLElement>(".char-count");
      if (countEl) {
        countEl.textContent = String(count);
      }
    }
  }

  private setupEventListeners(): void {
    const form = this.element as HTMLFormElement;
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      this.errorMessage.clear();

      const text = this.textarea.getValue().trim();
      if (!text) {
        this.errorMessage.setMessage("Сообщение не может быть пустым");
        return;
      }
      if (text.length > this.maxLength) {
        this.errorMessage.setMessage(`Сообщение не может быть длиннее ${this.maxLength} символов`);
        return;
      }

      try {
        await this.onSubmit?.(text, this.replyToMessage?.id || null);
        this.textarea.setValue("");
        this.updateCharCount();
        this.clearReply();
      } catch (err: unknown) {
        const msg =
          (err as { response?: { data?: { error?: string } } }).response?.data
            ?.error || "Ошибка отправки";
        this.errorMessage.setMessage(msg);
      }
    });
  }

  clear(): void {
    this.textarea.setValue("");
    this.updateCharCount();
    this.clearReply();
  }

  showError(message: string): void {
    this.errorMessage.setMessage(message);
  }

  clearError(): void {
    this.errorMessage.clear();
  }

  setReplyTo(message: Message | null): void {
    this.replyToMessage = message;
    this.updateReplyPreview();
    if (this.element) {
      const event = new CustomEvent('reply-changed', {
        detail: { messageId: message?.id || null },
      });
      this.element.dispatchEvent(event);
    }
  }

  clearReply(): void {
    this.replyToMessage = null;
    this.updateReplyPreview();
    if (this.element) {
      const event = new CustomEvent('reply-changed', {
        detail: { messageId: null },
      });
      this.element.dispatchEvent(event);
    }
  }

  private updateReplyPreview(): void {
    if (!this.element) return;
    const preview = this.querySelector<HTMLElement>(".reply-preview");
    if (!preview) return;

    if (this.replyToMessage) {
      preview.style.display = "flex";
      
      const author = preview.querySelector<HTMLElement>(
        ".reply-preview-author",
      );
      const text = preview.querySelector<HTMLElement>(".reply-preview-text");
      
      if (author) {
        author.textContent =
          this.replyToMessage.sender?.username ?? "Пользователь";
      }
      if (text) {
        const messageText = this.replyToMessage.text.length > 100
          ? this.replyToMessage.text.substring(0, 100) + "..."
          : this.replyToMessage.text;
        text.textContent = messageText;
      }
      
      const inputRow = this.querySelector<HTMLElement>(".composer-input-row");
      if (inputRow && preview.parentNode) {
        preview.parentNode.insertBefore(preview, inputRow);
      }
    } else {
      preview.style.display = "none";
    }
  }
}

