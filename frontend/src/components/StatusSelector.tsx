/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Component } from "../core/Component";
import { Select, type SelectOption } from "./UI/Select";
import { getStatusEmoji, getStatusText } from "../utils/statusUtils";
import type { UserStatus } from "../types";

export class StatusSelector extends Component {
  private select: Select;
  private currentStatus: UserStatus = "OFFLINE";
  private onStatusChange?: (status: UserStatus) => void;

  constructor(onStatusChange?: (status: UserStatus) => void) {
    super();
    this.onStatusChange = onStatusChange;

    const options: SelectOption[] = [
      { value: "ONLINE", label: `${getStatusEmoji("ONLINE")} ${getStatusText("ONLINE")}` },
      { value: "AWAY", label: `${getStatusEmoji("AWAY")} ${getStatusText("AWAY")}` },
      { value: "DND", label: `${getStatusEmoji("DND")} ${getStatusText("DND")}` },
      { value: "OFFLINE", label: `${getStatusEmoji("OFFLINE")} ${getStatusText("OFFLINE")}` },
    ];

    this.select = new Select({
      options,
      value: this.currentStatus,
      className: "status-select",
      onChange: (e) => {
        const status = (e.target as HTMLSelectElement).value as UserStatus;
        this.currentStatus = status;
        this.onStatusChange?.(status);
      },
    });
  }

  render(): HTMLElement {
    if (!this.element) {
      this.element = this.select.render();
    }
    return this.element;
  }

  setStatus(status: UserStatus): void {
    this.currentStatus = status;
    this.select.setValue(status);
  }

  getStatus(): UserStatus {
    return this.currentStatus;
  }
}

