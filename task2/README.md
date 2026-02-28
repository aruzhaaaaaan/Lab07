# Лабораторная 7.2 — Error Boundary и retry (task2)

Коротко:

- Error Boundary — компонент-класс, который перехватывает ошибки JavaScript в дереве, отображает запасной UI и предотвращает падение всего приложения.
- Здесь `ErrorBoundary` использует `getDerivedStateFromError` и предоставляет метод `resetError`.
- `ErrorFallback` принимает `resetError` и отображает кнопку "Try again".

Как запустить:

```bash
cd task2
npm install
npm run dev
```

Проверка:

1. Перейдите в `Dashboard`.
2. Нажмите "Crash component" — должно появиться сообщение об ошибке и кнопка "Try again".
3. Нажмите "Try again" — ошибка сбрасывается и можно снова загрузить страницу.
