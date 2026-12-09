# Отчет: Настройка CI (GitHub Actions)

## 1. Команды для повторяемой сборки и проверки
- **Установка зависимостей:** `npm install` (локально), `npm ci` (в CI строго по package-lock.json).
- **Запуск тестов:** `npm test` (команда прописана в package.json).

## 2. Ссылки и результаты
- **Ссылка на Pull Request (PR):** https://github.com/pengsongde-ctrl/Project-zadacnik/pull/1
- **Ссылка на успешный запуск CI (лог с тестами):** https://github.com/pengsongde-ctrl/Project-zadacnik/actions/runs/48374928714/job/148556966793

## 3. Проблемы и способы их решения
В ходе работы возникли две существенные проблемы, которые были успешно устранены:

**Проблема 1 (Локальная среда Windows):**
При запуске `npm test` в PowerShell возникла ошибка безопасности `PSecurityException` (выполнение сценариев отключено политикой системы).
**Решение:** Изменил политику выполнения скриптов командой `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`. После этого тесты успешно запустились локально.

**Проблема 2 (Сбой в CI):**
Первый запуск GitHub Actions завершился ошибкой (красный крестик) на шаге `Install dependencies`. В логах было указано: `Dependencies lock file is not found`.
**Решение:** Выполнил локально `npm install`, что создало файл `package-lock.json`. Закоммитил и запушил его в ветку `feature/ci`. CI перезапустился автоматически и прошел успешно (зеленая галочка), запустив реальные тесты (3 passed).