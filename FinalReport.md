# Итоговый отчёт: Мини-задачник (Project-zadacnik), релиз v1.0.0

## 1. Название проекта
Мини-задачник (Project-zadacnik)

## 2. Назначение
Простой трекер задач в браузере на чистом HTML/CSS/JS с сохранением данных
в `localStorage`. Позволяет добавлять задачи, отмечать выполненные, удалять
их и фильтровать по статусу. Не требует сборки, сервера и внешних зависимостей.

## 3. Ссылки
- **Репозиторий:** https://github.com/pengsongde-ctrl/Project-zadacnik
- **Релиз v1.0.0:** https://github.com/pengsongde-ctrl/Project-zadacnik/releases/tag/v1.0.0

## 4. Две ключевые функции
1. **Добавление, отметка и удаление задач с сохранением в `localStorage`** — данные переживают перезагрузку страницы и закрытие вкладки.
2. **Фильтрация задач по статусу** — переключение между «Все», «Активные», «Выполненные».

## 5. Команды запуска
```bash
git clone https://github.com/pengsongde-ctrl/Project-zadacnik.git
cd Project-zadacnik
python -m http.server 8000
# открыть в браузере: http://localhost:8000git add FinalReport.md