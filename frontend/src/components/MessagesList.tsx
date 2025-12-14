/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { MessageBubble } from "./MessageBubble";
import type { Message } from "../types";

export class MessagesList extends Component {
  private messages: Message[] = [];
  private currentUserId: number;
  private renderedIds: Set<number> = new Set();
  private bubbles: Map<number, MessageBubble> = new Map();
  private onReply?: (messageId: number) => void;
  private onLoadMore?: () => Promise<void>;
  private isLoading: boolean = false;
  private hasMore: boolean = false;
  private oldestMessageId: number | null = null;
  private loadingIndicator: HTMLElement | null = null;

  constructor(
    currentUserId: number,
    onReply?: (messageId: number) => void,
    onLoadMore?: () => Promise<void>,
  ) {
    super();
    this.currentUserId = currentUserId;
    this.onReply = onReply;
    this.onLoadMore = onLoadMore;
  }

  render(): HTMLElement {
    if (!this.element) {
      this.element = (
        <div className="messages"></div>
      ) as HTMLElement;
      this.setupScrollListener();
    }
    return this.element;
  }

  private setupScrollListener(): void {
    if (!this.element) return;

    this.element.addEventListener("scroll", () => {
      if (this.isLoading || !this.hasMore || !this.onLoadMore) return;

      if (this.element!.scrollTop < 200) {
        this.loadMore();
      }
    });
  }

  setMessages(
    messages: Message[],
    hasMore: boolean = false,
    oldestMessageId: number | null = null,
    scrollToBottom: boolean = true,
  ): void {
    this.messages = messages;
    this.hasMore = hasMore;
    this.oldestMessageId = oldestMessageId;
    this.renderedIds.clear();
    this.renderMessages(scrollToBottom);
  }

  prependMessages(
    messages: Message[],
    hasMore: boolean = false,
    oldestMessageId: number | null = null,
  ): void {
    const scrollHeight = this.element?.scrollHeight || 0;
    const scrollTop = this.element?.scrollTop || 0;

    const newMessages: Message[] = [];
    messages.reverse().forEach((msg) => {
      if (!this.renderedIds.has(msg.id)) {
        this.messages.unshift(msg);
        newMessages.push(msg);
      }
    });

    if (newMessages.length === 0) {
      this.hasMore = hasMore;
      this.oldestMessageId = oldestMessageId;
      return;
    }

    this.hasMore = hasMore;
    this.oldestMessageId = oldestMessageId;

    this.renderMessages(false);

    if (this.element) {
      const newScrollHeight = this.element.scrollHeight;
      this.element.scrollTop = newScrollHeight - scrollHeight + scrollTop;
    }
  }

  private async loadMore(): Promise<void> {
    if (this.isLoading || !this.hasMore || !this.onLoadMore) return;

    this.isLoading = true;
    this.showLoadingIndicator();

    try {
      await this.onLoadMore();
    } finally {
      this.isLoading = false;
      this.hideLoadingIndicator();
    }
  }

  private showLoadingIndicator(): void {
    if (!this.element || this.loadingIndicator) return;

    this.loadingIndicator = (
      <div className="messages-loading">
        <div className="loading-spinner"></div>
        <span>Загрузка сообщений...</span>
      </div>
    ) as HTMLElement;
    this.element.insertBefore(this.loadingIndicator, this.element.firstChild);
  }

  private hideLoadingIndicator(): void {
    if (this.loadingIndicator) {
      this.loadingIndicator.remove();
      this.loadingIndicator = null;
    }
  }

  appendMessage(message: Message): void {
    if (this.renderedIds.has(message.id)) return;

    this.renderedIds.add(message.id);
    this.messages.push(message);
    const isMine = message.senderId === this.currentUserId;
    const showAvatar = true;
    
    const bubble = new MessageBubble(message, isMine, this.onReply, showAvatar);
    const element = bubble.render();
    element.setAttribute("data-message-id", String(message.id));
    this.element?.appendChild(element);
    this.bubbles.set(message.id, bubble);
    requestAnimationFrame(() => {
      this.scrollToBottom();
    });
  }

  getOldestMessageId(): number | null {
    return this.oldestMessageId;
  }

  hasMoreMessages(): boolean {
    return this.hasMore;
  }

  getMessageById(messageId: number): Message | undefined {
    return this.messages.find((m) => m.id === messageId);
  }

  highlightMessage(messageId: number | null): void {
    if (this.element) {
      const allWrappers = this.element.querySelectorAll('.message-wrapper');
      allWrappers.forEach((wrapper) => {
        wrapper.classList.remove('replying-to');
      });
    }

    if (messageId && this.element) {
      const messageElement = this.element.querySelector(
        `[data-message-id="${messageId}"]`,
      );
      if (messageElement) {
        messageElement.classList.add('replying-to');
        messageElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }
  }

  private renderMessages(scrollToBottom: boolean = false): void {
    if (!this.element) return;

    const wasAtBottom =
      !scrollToBottom &&
      this.element.scrollHeight - this.element.scrollTop <=
        this.element.clientHeight + 50;
    const scrollHeight = this.element.scrollHeight;
    const scrollTop = this.element.scrollTop;

    this.element.innerHTML = "";
    this.bubbles.clear();

    if (this.loadingIndicator && this.hasMore) {
      this.element.appendChild(this.loadingIndicator);
    }

    if (!this.messages.length) {
      this.element.appendChild(
        <div className="muted">Сообщений пока нет</div>
      );
      return;
    }

    this.messages.forEach((msg) => {
      const isMine = msg.senderId === this.currentUserId;
      const showAvatar = true;
      const bubble = new MessageBubble(msg, isMine, this.onReply, showAvatar);
      const element = bubble.render();
      element.setAttribute("data-message-id", String(msg.id));
      this.element!.appendChild(element);
      this.bubbles.set(msg.id, bubble);
      this.renderedIds.add(msg.id);
    });

    if (scrollToBottom) {
      requestAnimationFrame(() => {
        this.scrollToBottom();
      });
    } else if (wasAtBottom) {
      requestAnimationFrame(() => {
        this.scrollToBottom();
      });
    } else {
      const newScrollHeight = this.element.scrollHeight;
      this.element.scrollTop = newScrollHeight - scrollHeight + scrollTop;
    }
  }

  private scrollToBottom(): void {
    if (this.element) {
      this.element.scrollTo({
        top: this.element.scrollHeight,
        behavior: "smooth",
      });
    }
  }
}

