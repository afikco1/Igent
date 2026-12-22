# Database

Igent uses a MySQL database named `igent_db`.

| File | Description |
|---|---|
| `schema.sql` | Creates the database and empty tables. Docker runs it automatically on the first start. |
| `export.sql` | A full export of the database: the tables and sample chats. |

## Tables

**conversations**: one row for each chat

| Column | Description |
|---|---|
| `conversation_id` | Unique id (UUID), primary key |
| `created_at` | When the chat started |

**messages**: one row for each message

| Column | Description |
|---|---|
| `message_id` | Primary key |
| `conversation_id` | The chat the message belongs to, foreign key |
| `role` | `user` for the user's messages, `assistant` for the chat's answers |
| `content` | The text of the message |
| `created_at` | When the message was saved |

Deleting a conversation also deletes its messages.

## Loading the sample chats

When the project runs in Docker:

```bash
docker exec igent_mysql sh -c "mysql -u root -pigent_root_password < /database/export.sql"
```

This replaces the chats that are already in the database.
