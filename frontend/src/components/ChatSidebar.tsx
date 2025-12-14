/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { ConversationList } from "./ConversationList";
import { UserProfile } from "./UserProfile";
import { Input } from "./UI/Input";
import { Button } from "./UI/Button";
import { ErrorMessage } from "./UI/ErrorMessage";
import type { Conversation, UserStatus } from "../types";

export class ChatSidebar extends Component {
  private conversationList: ConversationList;
  private userProfile?: UserProfile;
  private onNewChat?: (userId: number) => void;
  private userIdInput!: Input;
  private errorMessage!: ErrorMessage;
  private submitButton!: Button;

  constructor(
    onConversationClick?: (userId: number) => void,
    onNewChat?: (userId: number) => void,
    username?: string,
    userId?: number,
    onLogout?: () => void,
    onStatusChange?: (status: UserStatus) => void,
  ) {
    super();
    this.onNewChat = onNewChat;
    this.conversationList = new ConversationList(onConversationClick);
    
    if (username && userId) {
      this.userProfile = new UserProfile(
        username,
        userId,
        onLogout,
        onStatusChange,
      );
    }
  }

  render(): HTMLElement {
    if (!this.element) {
      this.userIdInput = new Input({
        type: "number",
        placeholder: "ID пользователя",
        min: "1",
      });

      this.submitButton = new Button({
        variant: "secondary",
        type: "submit",
        size: "sm",
        children: "Открыть",
      });

      this.errorMessage = new ErrorMessage({ size: "sm" });

      this.element = (
        <aside className="sidebar">
          <div className="sidebar-content">
            <div className="sidebar-title">Диалоги</div>
            {this.conversationList.render()}
            <form className="new-chat-form">
              {this.userIdInput.render()}
              {this.submitButton.render()}
              {this.errorMessage.render()}
            </form>
          </div>
          {this.userProfile && this.userProfile.render()}
        </aside>
      ) as HTMLElement;

      this.setupEventListeners();
    }
    return this.element;
  }

  private setupEventListeners(): void {
    const form = this.querySelector<HTMLFormElement>(".new-chat-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = Number(this.userIdInput.getValue());
      if (!id) {
        this.errorMessage.setMessage("Введите корректный ID");
        return;
      }
      this.errorMessage.clear();
      this.onNewChat?.(id);
      this.userIdInput.setValue("");
    });
  }

  setConversations(conversations: Conversation[]): void {
    this.conversationList.setConversations(conversations);
  }

  setCurrentUserId(userId: number | null): void {
    this.conversationList.setCurrentUserId(userId);
  }

  updateConversationStatus(userId: number, status: string): void {
    this.conversationList.updateConversationStatus(userId, status);
  }

  showError(message: string): void {
    this.errorMessage.setMessage(message);
  }

  setStatus(status: UserStatus): void {
    this.userProfile?.setStatus(status);
  }
}

