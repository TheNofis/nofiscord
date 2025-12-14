/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Page } from "../core/Page";
import { ChatHeader } from "../components/ChatHeader";
import { ChatSidebar } from "../components/ChatSidebar";
import { ChatArea } from "../components/ChatArea";
import { ConversationManager } from "../managers/ConversationManager";
import { MessageManager } from "../managers/MessageManager";
import { StatusManager } from "../managers/StatusManager";
import { TypingManager } from "../managers/TypingManager";
import {
  connectSocket,
  disconnectSocket,
  onNewMessage,
  onStopTyping,
  onTyping,
  onUserStatusChanged,
} from "../services/socket";
import { getAuthState } from "../context/AuthContext";
import type { Message, UserStatus } from "../types";

export class ChatPage extends Page {
  private auth = getAuthState();
  private chatHeader!: ChatHeader;
  private chatSidebar!: ChatSidebar;
  private chatArea!: ChatArea;
  private conversationManager: ConversationManager;
  private messageManager!: MessageManager;
  private statusManager: StatusManager;
  private typingManager: TypingManager;
  private currentUserId: number | null = null;
  private currentUserName: string | null = null;
  private socket: any;

  constructor(navigate: (path: string) => void) {
    super(navigate);
    this.conversationManager = new ConversationManager();
    this.statusManager = new StatusManager();
    this.typingManager = new TypingManager();
  }

  protected createElement(): HTMLElement {
    if (!this.auth.isAuthenticated || !this.auth.token || !this.auth.userId) {
      this.navigate("/login");
      return document.createElement("div");
    }

    this.socket = connectSocket(this.auth.token);
    this.messageManager = new MessageManager(
      this.auth.userId,
      this.auth.username || "Пользователь",
    );

    this.chatHeader = new ChatHeader();

    this.chatSidebar = new ChatSidebar(
      (userId) => this.handleConversationClick(userId),
      (userId) => this.handleNewChat(userId),
      this.auth.username || "Пользователь",
      this.auth.userId,
      () => this.handleLogout(),
      (status) => this.handleStatusChange(status),
    );

    this.chatArea = new ChatArea(
      this.auth.userId,
      (text, replyToId) => this.handleSendMessage(text, replyToId),
      () => this.handleTyping(),
      () => this.handleStopTyping(),
      () => this.handleLoadMoreMessages(),
    );

    const container = (
      <div className="page chat-page">
        {this.chatHeader.render()}
        <div className="chat-layout">
          {this.chatSidebar.render()}
          {this.chatArea.render()}
        </div>
      </div>
    ) as HTMLElement;

    return container;
  }

  protected setupEventListeners(): void {
    this.setupSocketListeners();
    this.loadInitialData();
  }

  private setupSocketListeners(): void {
    onNewMessage((message: Message) => {
      this.handleIncomingMessage(message);
    });

    onTyping((fromUserId: number) => {
      if (fromUserId === this.auth.userId) return;
      this.typingManager.addTypingUser(fromUserId);
      if (fromUserId === this.currentUserId) {
        this.chatArea.showTyping();
      }
    });

    onStopTyping((fromUserId: number) => {
      this.typingManager.removeTypingUser(fromUserId);
      if (fromUserId === this.currentUserId) {
        this.chatArea.hideTyping();
      }
    });

    onUserStatusChanged(({ userId, status }) => {
      this.conversationManager.updateUserStatus(userId, status as UserStatus);
      if (userId === this.currentUserId) {
        this.chatArea.setConversation(
          this.currentUserName || "",
          status as UserStatus,
        );
      }
      this.chatSidebar.updateConversationStatus(userId, status);
      this.chatSidebar.setConversations(
        this.conversationManager.getConversations(),
      );
    });

    this.socket.on("connect_error", () => {
      this.chatSidebar.showError("WebSocket: ошибка подключения");
    });
  }

  private async loadInitialData(): Promise<void> {
    try {
      await this.conversationManager.loadConversations();
      this.chatSidebar.setConversations(
        this.conversationManager.getConversations(),
      );

      const status = await this.statusManager.loadStatus();
      this.chatSidebar.setStatus(status);
    } catch (err) {
      console.error("Ошибка загрузки данных:", err);
    }
  }

  private handleLogout(): void {
    this.auth.logout();
    disconnectSocket();
    this.navigate("/login");
  }

  private async handleStatusChange(status: UserStatus): Promise<void> {
    try {
      await this.statusManager.updateStatus(status);
    } catch (err) {
      console.error("Ошибка обновления статуса:", err);
      this.chatSidebar.setStatus(this.statusManager.getStatus());
    }
  }

  private async handleConversationClick(userId: number): Promise<void> {
    this.chatArea.clearComposerError();
    this.chatSidebar.showError("");
    try {
      const { withUser, messages, hasMore, oldestMessageId } =
        await this.messageManager.getConversation(userId, 50);
      this.currentUserId = withUser.id;
      this.currentUserName = withUser.username;
      this.typingManager.clear();
      this.chatArea.hideTyping();

      this.chatArea.setConversation(
        withUser.username,
        (withUser.status as UserStatus) || "OFFLINE",
      );
      this.chatArea.setMessages(messages, hasMore, oldestMessageId);
      this.chatSidebar.setCurrentUserId(userId);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } }).response?.data
          ?.error || "Не удалось открыть диалог";
      this.chatSidebar.showError(msg);
    }
  }

  private async handleLoadMoreMessages(): Promise<void> {
    if (!this.currentUserId) return;

    const oldestMessageId = this.chatArea.getOldestMessageId();
    if (!oldestMessageId) return;

    try {
      const { messages, hasMore, oldestMessageId: newOldestId } =
        await this.messageManager.getConversation(
          this.currentUserId,
          50,
          oldestMessageId,
        );
      this.chatArea.prependMessages(messages, hasMore, newOldestId);
    } catch (err) {
      console.error("Ошибка загрузки сообщений:", err);
    }
  }

  private async handleNewChat(userId: number): Promise<void> {
    await this.handleConversationClick(userId);
  }

  private async handleSendMessage(
    text: string,
    replyToId?: number | null,
  ): Promise<void> {
    if (!this.currentUserId) {
      this.chatArea.showComposerError("Сначала выберите диалог");
      return;
    }

    try {
      await this.messageManager.sendMessage(
        this.currentUserId,
        text,
        replyToId,
      );
      this.chatArea.clearComposer();
      this.chatArea.clearReplyHighlight();
      await this.conversationManager.loadConversations();
      this.chatSidebar.setConversations(
        this.conversationManager.getConversations(),
      );
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } }).response?.data
          ?.error || "Ошибка отправки";
      this.chatArea.showComposerError(msg);
    }
  }

  private handleTyping(): void {
    if (this.currentUserId) {
      this.typingManager.notifyTyping(this.currentUserId);
    }
  }

  private handleStopTyping(): void {
    if (this.currentUserId) {
      this.typingManager.notifyStopTyping(this.currentUserId);
    }
  }

  private handleIncomingMessage(message: Message): void {
    if (
      message.senderId !== this.auth.userId &&
      message.receiverId !== this.auth.userId
    ) {
      return;
    }

    const counterpartId =
      message.senderId === this.auth.userId
        ? message.receiverId
        : message.senderId;

    if (this.currentUserId && this.currentUserId === counterpartId) {
      this.chatArea.appendMessage(message);
    }

    void this.conversationManager.loadConversations();
    this.chatSidebar.setConversations(
      this.conversationManager.getConversations(),
    );
  }

  protected destroy(): void {
    disconnectSocket();
  }
}

export function createChatPage(navigate: (path: string) => void): HTMLElement {
  const page = new ChatPage(navigate);
  return page.render();
}
