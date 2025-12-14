/** @jsx jsx */
import { jsx } from "../utils/jsx";
import { Page } from "../core/Page";
import { authApi } from "../services/api";
import { getAuthState } from "../context/AuthContext";
import { Card } from "../components/UI/Card";
import { Field } from "../components/UI/Field";
import { Input } from "../components/UI/Input";
import { Button } from "../components/UI/Button";
import { ErrorMessage } from "../components/UI/ErrorMessage";

export class LoginPage extends Page {
  private emailInput!: Input;
  private passwordInput!: Input;
  private errorMessage!: ErrorMessage;
  private submitButton!: Button;

  protected createElement(): HTMLElement {
    this.emailInput = new Input({
      type: "email",
      name: "email",
      placeholder: "Email",
      required: true,
    });

    this.passwordInput = new Input({
      type: "password",
      name: "password",
      placeholder: "Пароль",
      required: true,
    });

    this.errorMessage = new ErrorMessage({ size: "md" });

    this.submitButton = new Button({
      variant: "primary",
      type: "submit",
      children: "Войти",
    });

    const emailField = new Field({
      label: "Email",
      required: true,
      children: this.emailInput.render(),
    });

    const passwordField = new Field({
      label: "Пароль",
      required: true,
      children: this.passwordInput.render(),
    });

    const linkButton = new Button({
      variant: "link",
      type: "button",
      children: "Нет аккаунта? Регистрация",
      onClick: () => this.navigate("/register"),
    });

    const card = new Card({
      children: [
        emailField.render(),
        passwordField.render(),
        this.submitButton.render(),
        linkButton.render(),
        this.errorMessage.render(),
      ],
    });

    const cardElement = card.render();
    const form = (
      <form
        onSubmit={(e: Event) => {
          e.preventDefault();
          this.handleSubmit();
        }}
      >
        {cardElement}
      </form>
    ) as HTMLFormElement;

    return (
      <div className="page auth-page">
        <h1 className="title">Вход</h1>
        {form}
      </div>
    ) as HTMLElement;
  }

  private async handleSubmit(): Promise<void> {
    this.errorMessage.clear();

    try {
      const { token, userId, username } = await authApi.login({
        email: this.emailInput.getValue().trim(),
        password: this.passwordInput.getValue(),
      });

      getAuthState().setAuth({ token, userId, username });
      this.navigate("/");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } }).response?.data
          ?.error || "Не удалось войти";
      this.errorMessage.setMessage(msg);
    }
  }

  protected setupEventListeners(): void {
  }
}

export function createLoginPage(navigate: (path: string) => void): HTMLElement {
  const page = new LoginPage(navigate);
  return page.render();
}
