# Supabase — порядок застосування

**Префікс таблиць проєкту: `apxf1_`.** Одна база Supabase спокійно тримає 10-20+ тестових
проєктів: у кожного свій префікс, тому таблиці не конфліктують. Тут усе — `apxf1_profiles`,
`apxf1_comments`, `apxf1_comment_likes`, `apxf1_chat_messages`, `apxf1_news_reactions`
(+ в'юхи `apxf1_news_comment_counts`, `apxf1_news_reaction_counts`, функції `apxf1_is_admin()`,
`apxf1_can_write()`, `apxf1_my_role()`, тригер `apxf1_on_auth_user_created`).
Префікс змінюється в одному місці коду — `src/lib/supabase/tables.ts`.

**Service Role не використовується.** Сайт ходить у базу лише з `anon`-ключем,
доступ розмежовано через RLS і `auth.uid()`.

## Ролі

| Роль | Хто це | Що може |
|---|---|---|
| `guest` | анонім (без входу) або акаунт із роллю `guest` | лише читання: новини, залік, календар, чужі коментарі та чат |
| `user` | звичайний зареєстрований уболівальник (роль за замовчуванням) | усе, що гість + свої коментарі, реакції, повідомлення чату; редагує й видаляє **тільки свої** |
| `admin` | модератор | усе, що user + видаляє/редагує **будь-які** коментарі й повідомлення, змінює ролі інших |

Вхід — пошта + пароль (Supabase Auth). Роль зберігається в `apxf1_profiles.role`;
підвищити роль самому собі не можна — політика `apxf1_profiles_update_own` це блокує.

## 1. Виконати SQL

Supabase → SQL Editor, по порядку:

1. `01-profiles.sql` — профілі, ролі, хелпери `apxf1_is_admin()` / `apxf1_can_write()` / `apxf1_my_role()`, автостворення профілю
2. `02-comments.sql` — коментарі до новин + в'юха лічильників
3. `03-comment-likes.sql` — лайки коментарів
4. `04-chat-messages.sql` — спільний чат + Realtime
5. `05-news-reactions.sql` — реакції на новину
6. `06-make-admin.sql` — призначити себе модератором (замінити пошту), **після** реєстрації акаунта

## 2. Налаштування проєкту Supabase

- **Authentication → Providers → Email**: увімкнути.
- Для швидкого старту можна вимкнути `Confirm email`, інакше після реєстрації
  потрібне підтвердження поштою.
- **Authentication → URL Configuration → Site URL**: адреса сайту
  (`http://localhost:3052` для розробки).
- **Database → Replication**: `apxf1_chat_messages` має бути в публікації
  `supabase_realtime` (крок 4 додає її сам).

## 3. .env.local

```
NEXT_PUBLIC_SUPABASE_URL="https://<проєкт>.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="<anon public key>"
```

Поки ключі не заповнені, сайт працює в режимі гостя: новини, календар і таблиці
видно, а вхід, коментарі та чат показують підказку замість помилки.
