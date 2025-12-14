/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { StatusSelector } from "./StatusSelector";
import { Avatar } from "./UI/Avatar";
import type { UserStatus } from "../types";

export class UserProfile extends Component {
  private username: string;
  private userId: number;
  private statusSelector: StatusSelector;
  private avatar: Avatar;
  private onLogout?: () => void;
  private onStatusChange?: (status: UserStatus) => void;
  private currentStatus: UserStatus = "OFFLINE";
  private isMenuOpen: boolean = false;
  private menuElement: HTMLElement | null = null;

  constructor(
    username: string,
    userId: number,
    onLogout?: () => void,
    onStatusChange?: (status: UserStatus) => void,
  ) {
    super();
    this.username = username;
    this.userId = userId;
    this.onLogout = onLogout;
    this.onStatusChange = onStatusChange;
    this.statusSelector = new StatusSelector(onStatusChange);
    this.avatar = new Avatar({ text: username, size: "md" });
  }

  render(): HTMLElement {
    if (!this.element) {
      const statusClass = `status-badge-${this.currentStatus.toLowerCase()}`;

      this.menuElement = (
        <div className="user-profile-menu" style={{ display: "none" }}>
          <div className="user-profile-menu-item" onClick={() => {
            this.onLogout?.();
            this.closeMenu();
          }}>
            Выйти
          </div>
        </div>
      ) as HTMLElement;

      this.element = (
        <div className="user-profile">
          <div className="user-profile-avatar-wrapper" onClick={() => this.toggleMenu()}>
            {this.avatar.render()}
            {this.menuElement}
          </div>
          <div className="user-profile-info">
            <div className="user-profile-name"><span>{this.username}</span><span className="user-profile-id">#{this.userId}</span></div>
            <div className="user-profile-status">
              <span className={`status-badge ${statusClass}`}>
                <span className="status-indicator"></span>
              </span>
              {this.statusSelector.render()}
            </div>
          </div>
        </div>
      ) as HTMLElement;

      this.setupEventListeners();
    }
    return this.element;
  }

  private setupEventListeners(): void {
    document.addEventListener("click", (e) => {
      if (
        this.isMenuOpen &&
        this.element &&
        !this.element.contains(e.target as Node)
      ) {
        this.closeMenu();
      }
    });
  }

  private toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    if (this.menuElement) {
      this.menuElement.style.display = this.isMenuOpen ? "block" : "none";
    }
  }

  private closeMenu(): void {
    this.isMenuOpen = false;
    if (this.menuElement) {
      this.menuElement.style.display = "none";
    }
  }

  setStatus(status: UserStatus): void {
    this.currentStatus = status;
    this.statusSelector.setStatus(status);
    if (this.element) {
      const statusBadge = this.element.querySelector<HTMLElement>(".status-badge");
      if (statusBadge) {
        statusBadge.className = `status-badge status-badge-${status.toLowerCase()}`;
      }
    }
  }
}

