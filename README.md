# 💬 Chat Application - Клон Discord

**Курсовая работа для колледжа Hexlet**

Веб-приложение для обмена сообщениями в реальном времени, вдохновленное дизайном Discord. Приложение реализует основные функции мессенджера: отправку сообщений, статусы пользователей, индикаторы печатания и возможность отвечать на конкретные сообщения.

---

## 📋 Оглавление

- [Описание проекта](#описание-проекта)
- [Основной функционал](#основной-функционал)
- [Скриншоты приложения](#скриншоты-приложения)
- [Технологический стек](#технологический-стек)
- [Архитектура проекта](#архитектура-проекта)
- [Установка и запуск](#установка-и-запуск)
- [Структура проекта](#структура-проекта)
- [API документация](#api-документация)

---

## 🎯 Описание проекта

### Что это за приложение?

**Chat Application** — это полнофункциональное веб-приложение для обмена сообщениями в реальном времени, разработанное как курсовая работа для колледжа Hexlet. Приложение представляет собой упрощенную версию популярного мессенджера Discord с фокусом на основные функции общения.


### Основные возможности

- ✅ **Регистрация и авторизация** пользователей
- ✅ **Отправка и получение сообщений** в реальном времени
- ✅ **Статусы пользователей**: Онлайн, Отошел, Не беспокоить, Офлайн
- ✅ **Индикатор печатания**: показывает, когда собеседник набирает сообщение
- ✅ **Ответ на сообщения**: возможность отвечать на конкретное сообщение в диалоге
- ✅ **Пагинация сообщений**: загрузка истории сообщений при прокрутке вверх
- ✅ **Список диалогов**: отображение всех активных бесед с последними сообщениями

---

## 🖼️ Скриншоты приложения

### Главный экран приложения

![Главный экран](screenshots/main-screen.png)
*Основной интерфейс чата с боковой панелью диалогов и областью сообщений*

### Страница входа

![Страница входа](screenshots/login-page.png)
*Форма авторизации пользователя*

### Страница регистрации

![Страница регистрации](screenshots/register-page.png)
*Форма регистрации нового пользователя*

### Чат с сообщениями

![Чат с сообщениями](screenshots/chat-messages.png)
*Интерфейс диалога с историей сообщений, ответами и индикатором печатания*

---

## 🛠️ Технологический стек

### Backend

| Технология | Версия | Назначение |
|------------|--------|------------|
| **Node.js** | 20+ | Серверная платформа |
| **TypeScript** | 5.9.3 | Типизированный JavaScript |
| **Express** | 5.2.1 | Веб-фреймворк для Node.js |
| **Socket.IO** | 4.8.1 | Real-time коммуникация через WebSocket |
| **Prisma** | 7.1.0 | ORM для работы с базой данных |
| **PostgreSQL** | 16 | Реляционная база данных |
| **JWT** | 9.0.3 | Аутентификация и авторизация |
| **bcryptjs** | 3.0.3 | Хеширование паролей |
| **Joi** | 18.0.2 | Валидация данных |
| **dotenv** | 17.2.3 | Управление переменными окружения |

### Frontend

| Технология | Версия | Назначение |
|------------|--------|------------|
| **TypeScript** | 5.9.3 | Типизированный JavaScript |
| **Vite** | 7.2.4 | Сборщик и dev-сервер |
| **Axios** | 1.13.2 | HTTP клиент для API запросов |
| **Socket.IO Client** | 4.8.1 | WebSocket клиент |
| **Custom JSX** | - | Собственная реализация JSX без React |
| **CSS3** | - | Стилизация в стиле Discord |

### DevOps

| Инструмент | Назначение |
|------------|------------|
| **Docker** | Контейнеризация приложения |
| **Docker Compose** | Оркестрация контейнеров |
| **Nginx** | Reverse proxy и статический сервер |
| **Git** | Система контроля версий |

---

## 🏗️ Архитектура проекта

### Backend архитектура

Проект следует принципу **"Controller ≠ Logic ≠ Transport"**, что означает четкое разделение ответственности:

```
src/
├── app.ts                    # Сборка Express приложения
├── server.ts                 # Точка входа, запуск сервера
├── config/                   # Конфигурация (БД)
├── modules/                  # Модули приложения
│   ├── auth/                 # Модуль аутентификации
│   │   ├── auth.controller.ts    # Обработка HTTP запросов
│   │   ├── auth.service.ts       # Бизнес-логика
│   │   ├── auth.repository.ts    # Работа с БД
│   │   ├── auth.routes.ts        # Маршрутизация
│   │   ├── auth.types.ts         # TypeScript типы
│   │   └── auth.validators.ts    # Валидация данных
│   ├── chat/                 # Модуль чата
│   └── user/                 # Модуль пользователей
├── socket/                   # WebSocket модули
│   ├── index.ts              # Инициализация Socket.IO
│   ├── middlewares/          # Middleware для WebSocket
│   └── modules/              # Socket модули
│       ├── chat/             # Chat gateway и service
│       └── presence/         # Presence gateway и service
├── middlewares/              # HTTP middleware
└── shared/                   # Общие модули
    ├── logger/               # Система логирования
    └── types/                # Общие типы
```

**Принципы архитектуры:**
- **Routes** — только связывание URL → Controller
- **Controller** — парсинг запроса + формирование ответа
- **Service** — вся бизнес-логика
- **Repository** — работа с базой данных
- **Модуль = полностью автономен**

### Frontend архитектура

Frontend построен на принципах **ООП** и **компонентного подхода**:

```
src/
├── main.ts                   # Точка входа, роутинг
├── core/                     # Базовые классы
│   ├── Component.ts          # Базовый класс компонента
│   └── Page.ts               # Базовый класс страницы
├── pages/                    # Страницы приложения
│   ├── LoginPage.tsx         # Страница входа
│   ├── RegisterPage.tsx      # Страница регистрации
│   └── ChatPage.tsx          # Главная страница чата
├── components/               # UI компоненты
│   ├── ChatArea.tsx          # Область чата
│   ├── ChatSidebar.tsx       # Боковая панель
│   ├── MessageBubble.tsx     # Компонент сообщения
│   ├── MessageComposer.tsx   # Поле ввода сообщения
│   └── UI/                   # UI Kit компоненты
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Card.tsx
│       └── ...
├── managers/                # Менеджеры состояния
│   ├── ConversationManager.ts
│   ├── MessageManager.ts
│   ├── StatusManager.ts
│   └── TypingManager.ts
├── services/                 # Сервисы
│   ├── api.ts               # HTTP API клиент
│   └── socket.ts            # WebSocket клиент
└── utils/                    # Утилиты
    ├── jsx.ts               # JSX реализация
    └── statusUtils.ts       # Утилиты для статусов
```

**Принципы архитектуры:**
- **Component** — переиспользуемые UI компоненты
- **Page** — страницы приложения
- **Manager** — управление бизнес-логикой и состоянием
- **Service** — взаимодействие с API и WebSocket

### База данных

Схема базы данных (Prisma):

```prisma
model User {
  id        Int        @id @default(autoincrement())
  email     String     @unique
  password  String
  username  String
  status    UserStatus @default(OFFLINE)
  createdAt DateTime   @default(now())
  
  sentMessages     Message[] @relation("SentMessages")
  receivedMessages Message[] @relation("ReceivedMessages")
}

model Message {
  id        Int      @id @default(autoincrement())
  text      String
  createdAt DateTime @default(now())
  
  senderId   Int
  receiverId Int
  replyToId  Int?
  
  sender     User    @relation("SentMessages")
  receiver   User    @relation("ReceivedMessages")
  replyTo    Message? @relation("MessageReplies")
  replies    Message[] @relation("MessageReplies")
}

enum UserStatus {
  ONLINE
  AWAY
  DND
  OFFLINE
}
```

---

## 🚀 Установка и запуск

### Предварительные требования

- Node.js 20+
- PostgreSQL 16+
- Docker и Docker Compose (опционально)

### Локальная разработка

#### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd study
```

#### 2. Настройка Backend

```bash
cd backend

# Установка зависимостей
npm install

# Создание .env файла
cp .env.example .env

# Редактирование .env (указать DATABASE_URL, JWT_SECRET и т.д.)
nano .env

# Запуск миграций
npx prisma migrate dev

# Запуск в режиме разработки
npm run dev
```

Backend будет доступен на `http://localhost:3000`

#### 3. Настройка Frontend

```bash
cd frontend

# Установка зависимостей
npm install

# Создание .env файла (опционально)
cp .env.example .env

# Запуск dev-сервера
npm run dev
```

Frontend будет доступен на `http://localhost:3000` (или порт из VITE_SERVER_PORT)

### Docker запуск

#### Быстрый старт

```bash
# В корне проекта
docker-compose up -d
```

Приложение будет доступно на `http://localhost`

#### Отдельная папка для деплоя

```bash
cd deploy

# Создание .env файла
cp .env.example .env

# Редактирование .env
nano .env

# Запуск всех сервисов
docker-compose up -d
```

Сервисы:
- **Nginx**: `http://localhost:80` (или порт из NGINX_PORT)
- **Backend**: `http://localhost:3000` (или порт из BACKEND_PORT)
- **Frontend**: `http://localhost:3000` (внутренний порт)
- **PostgreSQL**: `localhost:5432`

### Переменные окружения

#### Backend (.env)

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/chat?schema=public

# JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=24h

# CORS
CORS_ORIGIN=*

# Security
BCRYPT_ROUNDS=10

# Logging
LOG_LEVEL=INFO
```

#### Frontend (.env)

```env
# API Configuration
VITE_API_URL=http://localhost:3000

# Development Server
VITE_SERVER_PORT=3000
VITE_ALLOWED_HOSTS=localhost,127.0.0.1
```

---

## 📁 Структура проекта

```
study/
├── backend/                  # Backend приложение
│   ├── src/
│   │   ├── modules/         # Модули (auth, chat, user)
│   │   ├── socket/          # WebSocket модули
│   │   ├── shared/          # Общие модули (logger, types)
│   │   ├── config/          # Конфигурация
│   │   ├── middlewares/     # HTTP middleware
│   │   ├── app.ts           # Сборка приложения
│   │   └── server.ts        # Точка входа
│   ├── prisma/              # Prisma схемы и миграции
│   ├── Dockerfile
│   └── package.json
│
├── frontend/                # Frontend приложение
│   ├── src/
│   │   ├── components/      # UI компоненты
│   │   ├── pages/           # Страницы
│   │   ├── managers/        # Менеджеры состояния
│   │   ├── services/        # API и WebSocket клиенты
│   │   ├── core/            # Базовые классы
│   │   └── utils/           # Утилиты
│   ├── Dockerfile
│   └── package.json
│
├── deploy/                  # Docker деплой конфигурация
│   ├── docker-compose.yml   # Compose файл для деплоя
│   ├── nginx.conf           # Nginx конфигурация
│   └── README.md            # Инструкции по деплою
│
├── docker-compose.yml       # Локальная разработка
├── .env.example            # Пример переменных окружения
└── README.md               # Этот файл
```

---

## 📡 API документация

### Аутентификация

#### POST `/api/auth/register`
Регистрация нового пользователя

**Request:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt-token",
  "userId": 1,
  "username": "username"
}
```

#### POST `/api/auth/login`
Вход в систему

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt-token",
  "userId": 1,
  "username": "username"
}
```

### Сообщения

#### GET `/api/messages/conversations`
Получить список всех диалогов

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
[
  {
    "user": {
      "id": 2,
      "username": "user2",
      "status": "ONLINE"
    },
    "lastMessage": {
      "id": 1,
      "text": "Привет!",
      "createdAt": "2024-01-01T12:00:00Z",
      "senderId": 2,
      "receiverId": 1
    }
  }
]
```

#### GET `/api/messages/:userId?limit=50&beforeId=100`
Получить сообщения диалога с пользователем

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `limit` (optional) - количество сообщений (по умолчанию 50)
- `beforeId` (optional) - ID сообщения для пагинации

**Response:**
```json
{
  "withUser": {
    "id": 2,
    "username": "user2",
    "status": "ONLINE"
  },
  "messages": [
    {
      "id": 1,
      "text": "Привет!",
      "createdAt": "2024-01-01T12:00:00Z",
      "senderId": 2,
      "receiverId": 1,
      "replyToId": null
    }
  ],
  "hasMore": false,
  "oldestMessageId": 1
}
```

#### POST `/api/messages`
Отправить сообщение

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "receiverId": 2,
  "text": "Привет!",
  "replyToId": 1  // опционально
}
```

**Response:**
```json
{
  "id": 1,
  "text": "Привет!",
  "createdAt": "2024-01-01T12:00:00Z",
  "senderId": 1,
  "receiverId": 2,
  "replyToId": null
}
```

### Пользователь

#### GET `/api/user/status`
Получить статус текущего пользователя

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": 1,
  "username": "user1",
  "status": "ONLINE"
}
```

#### PUT `/api/user/status`
Обновить статус пользователя

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "status": "AWAY"  // ONLINE, AWAY, DND, OFFLINE
}
```

**Response:**
```json
{
  "id": 1,
  "username": "user1",
  "status": "AWAY"
}
```

### WebSocket события

#### События клиента → сервера

- `send_message` - отправить сообщение
- `typing` - начать печатать
- `stop_typing` - прекратить печатать
- `update_status` - обновить статус

#### События сервера → клиента

- `new_message` - новое сообщение
- `typing` - пользователь печатает
- `stop_typing` - пользователь перестал печатать
- `user_status_changed` - изменился статус пользователя
- `error` - ошибка

---

## 🎓 Образовательные цели

Этот проект был разработан в рамках курсовой работы для колледжа Hexlet с целью:

1. **Изучения современных технологий** веб-разработки
2. **Практики архитектурных паттернов** и принципов SOLID
3. **Освоения real-time коммуникации** через WebSocket
4. **Создания полнофункционального** fullstack приложения
5. **Применения best practices** в разработке

---

## 📝 Лицензия

Этот проект создан в образовательных целях для курсовой работы.

---

## 👨‍💻 Автор

**Студент колледжа Hexlet**

---

## 🙏 Благодарности

- **Hexlet** - за образовательную программу
- **Discord** - за вдохновение в дизайне интерфейса
- **Сообщество разработчиков** - за открытые инструменты и библиотеки
