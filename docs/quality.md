# Контроль якості

Замість SonarQube (потребує окремого сервера) використано вбудовані інструменти GitHub і відкриті утиліти. Усі перевірки запускаються в CI для кожного PR.

| Перевірка | Інструмент | Де | Поріг |
| --- | --- | --- | --- |
| Стиль коду | ESLint, Prettier | `build-and-test` | 0 помилок |
| Типи | `tsc --noEmit` | `build-and-test` | 0 помилок |
| Юніт-тести і покриття | Vitest, v8 | `build-and-test` | покриття `src/lib` ≥ 60 % рядків |
| Наскрізні сценарії | Playwright | `e2e` | усі сценарії проходять |
| Доступність | axe-core | `e2e` | 0 порушень WCAG 2.1 AA |
| Безпека коду | CodeQL (security-and-quality) | `codeql.yml` | 0 нових сповіщень |
| Продуктивність, SEO | Lighthouse CI | `lighthouse` | доступність ≥ 95, best practices і SEO ≥ 90, продуктивність ≥ 90 (попередження) |

## Результат Lighthouse (17.12.2026, desktop)

| Сторінка | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| /uk/ | 100 | 100 | 100 | 100 |
| /uk/publications/ | 100 | 100 | 100 | 100 |
| /uk/kpi/ | 100 | 100 | 100 | 100 |
| /en/workpackages/ | 100 | 100 | 100 | 100 |

Обов'язкові перевірки гілки main: `build-and-test`, `e2e`.
