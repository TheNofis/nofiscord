/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { ConversationItem } from "./ConversationItem";
import type { Conversation } from "../types";

export class ConversationList extends Component {
  private conversations: Conversation[] = [];
  private currentUserId: number | null = null;
  private items: Map<number, ConversationItem> = new Map();
  private onConversationClick?: (userId: number) => void;

  constructor(onConversationClick?: (userId: number) => void) {
    super();
    this.onConversationClick = onConversationClick;
  }

  render(): HTMLElement {
    if (!this.element) {
      this.element = (
        <div className="conversation-list"></div>
      ) as HTMLElement;
    }
    return this.element;
  }

  setConversations(conversations: Conversation[]): void {
    this.conversations = conversations;
    this.renderConversations();
  }

  setCurrentUserId(userId: number | null): void {
    this.currentUserId = userId;
    this.updateActiveStates();
  }

  private renderConversations(): void {
    if (!this.element) return;

    this.element.innerHTML = "";

    if (!this.conversations.length) {
      this.element.appendChild(
        <div className="muted">Диалогов пока нет</div>
      );
      return;
    }

    this.items.clear();

    this.conversations.forEach((conv) => {
      const isActive = conv.user.id === this.currentUserId;
      const item = new ConversationItem(conv, isActive, this.onConversationClick);
      const element = item.render();
      this.element!.appendChild(element);
      this.items.set(conv.user.id, item);
    });
  }

  private updateActiveStates(): void {
    this.items.forEach((item, userId) => {
      item.updateActive(userId === this.currentUserId);
    });
  }

  updateConversationStatus(userId: number, status: string): void {
    const item = this.items.get(userId);
    if (item) {
      const conv = this.conversations.find((c) => c.user.id === userId);
      if (conv) {
        conv.user.status = status as any;
        const isActive = userId === this.currentUserId;
        const newItem = new ConversationItem(conv, isActive, this.onConversationClick);
        const newElement = newItem.render();
        const oldElement = item.getElement();
        if (oldElement && oldElement.parentNode) {
          oldElement.parentNode.replaceChild(newElement, oldElement);
        }
        this.items.set(userId, newItem);
      }
    }
  }
}

