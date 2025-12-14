import { Component } from "./Component";

export abstract class Page extends Component {
  protected navigate: (path: string) => void;

  constructor(navigate: (path: string) => void) {
    super();
    this.navigate = navigate;
  }

  render(): HTMLElement {
    if (!this.element) {
      this.element = this.createElement();
      this.setupEventListeners();
    }
    return this.element;
  }

  protected abstract createElement(): HTMLElement;
  protected setupEventListeners(): void {
  }
}

