# Docker Deployment

Эта папка содержит конфигурацию для деплоя приложения через Docker Compose.

## Структура

- `docker-compose.yml` - конфигурация всех сервисов
- `nginx.conf` - конфигурация Nginx для проксирования запросов
- `.env.example` - пример файла с переменными окружения

## Сервисы

1. **postgres** - PostgreSQL база данных
2. **backend** - Backend API сервер
3. **frontend** - Frontend приложение (собирается и запускается на порту 3000)
4. **nginx** - Nginx для проксирования запросов к backend и раздачи статики frontend

## Быстрый старт

1. Скопируйте `.env.example` в `.env`:
   ```bash
   cp .env.example .env
   ```

2. Отредактируйте `.env` файл и установите нужные значения (особенно `JWT_SECRET`)

3. Запустите все сервисы:
   ```bash
   docker-compose up -d
   ```

4. Приложение будет доступно на порту 80 (или на порту указанном в `NGINX_PORT`)

## Остановка

```bash
docker-compose down
```

## Остановка с удалением volumes

```bash
docker-compose down -v
```

## Пересборка

Если нужно пересобрать образы:

```bash
docker-compose build
docker-compose up -d
```

## Логи

Просмотр логов всех сервисов:
```bash
docker-compose logs -f
```

Просмотр логов конкретного сервиса:
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f nginx
```

## Порты

По умолчанию:
- **Nginx**: 80
- **Backend**: 3000
- **Frontend**: 3000 (внутренний, не пробрасывается наружу)
- **PostgreSQL**: 5432

Все порты можно изменить через переменные окружения в `.env` файле.

