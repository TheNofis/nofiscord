/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { MessagesList } from "./MessagesList";
import { MessageComposer } from "./MessageComposer";
import { TypingIndicator } from "./TypingIndicator";
import { getStatusText } from "../utils/statusUtils";
import type { UserStatus, Message } from "../types";

export class ChatArea extends Component {
  private messagesList: MessagesList;
  private messageComposer: MessageComposer;
  private typingIndicator: TypingIndicator;
  private currentUserId: number;
  private currentUserName: string | null = null;
  private currentUserStatus: UserStatus = "OFFLINE";
  private headerElement: HTMLElement | null = null;
  private messages: Message[] = [];

  constructor(
    currentUserId: number,
    onSubmit?: (text: string, replyToId?: number | null) => Promise<void>,
    onTyping?: () => void,
    onStopTyping?: () => void,
    onLoadMore?: () => Promise<void>,
  ) {
    super();
    this.currentUserId = currentUserId;
    this.messagesList = new MessagesList(
      currentUserId,
      (messageId) => this.handleReplyClick(messageId),
      onLoadMore,
    );
    this.messageComposer = new MessageComposer(onSubmit, onTyping, onStopTyping);
    this.typingIndicator = new TypingIndicator();
  }

  private handleReplyClick(messageId: number): void {
    const message = this.messagesList.getMessageById(messageId);
    if (message) {
      this.messageComposer.setReplyTo(message);
      this.messagesList.highlightMessage(messageId);
    }
  }

  clearReplyHighlight(): void {
    this.messagesList.highlightMessage(null);
  }

  render(): HTMLElement {
    if (!this.element) {
      this.element = (
        <section className="chat-area">
          <div className="chat-with">
            <span>Выберите диалог</span>
            <span className="chat-status"></span>
          </div>
          <div className="chat-content">
            {this.typingIndicator.render()}
            {this.messagesList.render()}
          </div>
          {this.messageComposer.render()}
        </section>
      ) as HTMLElement;

      this.headerElement = this.querySelector<HTMLElement>(".chat-with");
      
      const composerElement = this.messageComposer.getElement();
      if (composerElement) {
        composerElement.addEventListener('reply-changed', ((e: CustomEvent) => {
          const messageId = e.detail?.messageId;
          this.messagesList.highlightMessage(messageId);
        }) as EventListener);
      }
    }
    return this.element;
  }

  setConversation(userName: string, status: UserStatus): void {
    this.currentUserName = userName;
    this.currentUserStatus = status;
    this.updateHeader();
  }

  private updateHeader(): void {
    if (!this.headerElement || !this.currentUserName) return;

    const statusText = getStatusText(this.currentUserStatus);
    const statusClass = `status-badge-${this.currentUserStatus.toLowerCase()}`;
    this.headerElement.innerHTML = `<span>Диалог с ${this.currentUserName}</span> <span class="chat-status"><span class="status-badge ${statusClass}"><span class="status-indicator"></span></span> ${statusText}</span>`;
  }

  setMessages(
    messages: Message[],
    hasMore: boolean = false,
    oldestMessageId: number | null = null,
  ): void {
    this.messages = messages;
    this.messagesList.setMessages(messages, hasMore, oldestMessageId, true);
  }

  prependMessages(
    messages: Message[],
    hasMore: boolean = false,
    oldestMessageId: number | null = null,
  ): void {
    this.messages = [...messages, ...this.messages];
    this.messagesList.prependMessages(messages, hasMore, oldestMessageId);
  }

  getOldestMessageId(): number | null {
    return this.messagesList.getOldestMessageId();
  }

  hasMoreMessages(): boolean {
    return this.messagesList.hasMoreMessages();
  }

  appendMessage(message: Message): void {
    this.messages.push(message);
    this.messagesList.appendMessage(message);
  }

  showTyping(): void {
    this.typingIndicator.show();
  }

  hideTyping(): void {
    this.typingIndicator.hide();
  }

  clearComposer(): void {
    this.messageComposer.clear();
  }

  showComposerError(message: string): void {
    this.messageComposer.showError(message);
  }

  clearComposerError(): void {
    this.messageComposer.clearError();
  }
}

