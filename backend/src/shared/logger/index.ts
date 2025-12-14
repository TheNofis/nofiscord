export enum LogLevel {
  ERROR = 0,
  WARN = 1,
  INFO = 2,
  DEBUG = 3,
}

class Logger {
  private level: LogLevel;
  private isDevelopment: boolean;

  constructor() {
    const envLevel = process.env.LOG_LEVEL?.toUpperCase();
    this.level = envLevel ? (LogLevel[envLevel as keyof typeof LogLevel] ?? LogLevel.INFO) : LogLevel.INFO;
    this.isDevelopment = process.env.NODE_ENV !== "production";
  }

  private formatMessage(level: string, message: string, ...args: unknown[]): string {
    const timestamp = new Date().toISOString();
    const formattedArgs = args.length > 0 ? ` ${this.formatArgs(args)}` : "";
    return `[${timestamp}] [${level}] ${message}${formattedArgs}`;
  }

  private formatArgs(args: unknown[]): string {
    return args
      .map((arg) => {
        if (arg instanceof Error) {
          return `${arg.message}\n${arg.stack}`;
        }
        if (typeof arg === "object") {
          return JSON.stringify(arg, null, 2);
        }
        return String(arg);
      })
      .join(" ");
  }

  private shouldLog(level: LogLevel): boolean {
    return level <= this.level;
  }

  private getColorCode(level: LogLevel): string {
    if (!this.isDevelopment) return "";
    
    const colors = {
      [LogLevel.ERROR]: "\x1b[31m", // Red
      [LogLevel.WARN]: "\x1b[33m",  // Yellow
      [LogLevel.INFO]: "\x1b[36m",  // Cyan
      [LogLevel.DEBUG]: "\x1b[90m", // Gray
    };
    return colors[level] || "";
  }

  private resetColor(): string {
    return this.isDevelopment ? "\x1b[0m" : "";
  }

  private log(level: LogLevel, levelName: string, message: string, ...args: unknown[]): void {
    if (!this.shouldLog(level)) return;

    const color = this.getColorCode(level);
    const reset = this.resetColor();
    const formatted = this.formatMessage(levelName, message, ...args);

    if (level === LogLevel.ERROR) {
      console.error(`${color}${formatted}${reset}`);
    } else {
      console.log(`${color}${formatted}${reset}`);
    }
  }

  error(message: string, ...args: unknown[]): void {
    this.log(LogLevel.ERROR, "ERROR", message, ...args);
  }

  warn(message: string, ...args: unknown[]): void {
    this.log(LogLevel.WARN, "WARN", message, ...args);
  }

  info(message: string, ...args: unknown[]): void {
    this.log(LogLevel.INFO, "INFO", message, ...args);
  }

  debug(message: string, ...args: unknown[]): void {
    this.log(LogLevel.DEBUG, "DEBUG", message, ...args);
  }
}

export const logger = new Logger();

