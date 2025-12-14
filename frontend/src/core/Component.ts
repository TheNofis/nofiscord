export abstract class Component {
  protected element: HTMLElement | null = null;

  abstract render(): HTMLElement;

  mount(parent: HTMLElement): void {
    if (this.element) {
      parent.appendChild(this.element);
    }
  }

  unmount(): void {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
    this.destroy();
  }

  protected destroy(): void {
  }

  getElement(): HTMLElement | null {
    return this.element;
  }

  protected querySelector<T extends HTMLElement = HTMLElement>(
    selector: string,
  ): T | null {
    return this.element?.querySelector<T>(selector) ?? null;
  }

  protected querySelectorAll<T extends HTMLElement = HTMLElement>(
    selector: string,
  ): NodeListOf<T> {
    return this.element?.querySelectorAll<T>(selector) ?? (document.createDocumentFragment().querySelectorAll<T>(selector));
  }
}

