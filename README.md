# Igent

An AI chat website. You talk to Igent in English or Hebrew, and it keeps the context of the whole conversation.
Every chat is saved: refreshing the page keeps the current chat open, and earlier chats can be opened or deleted from the sidebar.

Project 4 in the Full Stack Web Developer course, John Bryce Training.
Created by Afik Cohen.

**GitHub repository:** https://github.com/afikco1/Igent

| Part | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, React Router |
| Backend | Python, Flask, REST API |
| AI model | Google Gemini (`gemini-3.5-flash-lite`) |
| Database | MySQL |

## Project structure

```
Igent/
├── docker-compose.yml          runs the whole system in Docker
├── Database/
│   └── schema.sql              creates the database and the tables
├── Backend/
│   ├── app.py                  starts the server
│   ├── routes/                 the server addresses
│   ├── controllers/            checks the request and returns the response
│   ├── services/               calls Gemini
│   ├── models/                 SQL queries
│   ├── config/                 database connection
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .env.example
│   └── Igent.postman_collection.json
└── Frontend/
    ├── Dockerfile
    ├── nginx.conf              serves the site and forwards /api to the server
    └── src/
        ├── api.ts              calls the server
        ├── context/            the state of the chat and the list of chats
        ├── components/
        └── pages/              Home and About
```

## Run with Docker

1. Install and open Docker Desktop.
2. Create `Backend/.env` from `Backend/.env.example` and set `GEMINI_API_KEY` ([get a key](https://aistudio.google.com/apikey)).
3. In the project folder run:

```bash
docker compose up -d --build
```

| What | Address |
|---|---|
| Website | http://localhost:8081 |
| REST API | http://localhost:5002/api |
| MySQL | localhost:3308 |

The database and the tables are created on the first run. After changing `.env` or the code, run the same command again.
To stop everything, run `docker compose stop`. The chats are kept.

## Run without Docker (development)

You need Python 3.11 or newer, and Node.js 20.19 or newer (or 22.12 and up).
If the Docker version is running, stop its server first, because both use port 5002: `docker compose stop backend`.

### 1. Database

Run only MySQL in Docker, on port 3308:

```bash
docker compose up -d mysql
```

Or use a MySQL 8 server that is already installed. Open `Database/schema.sql` in MySQL Workbench and run it, or use the terminal:

```bash
mysql -u root -p -e "source Database/schema.sql"
```

Then set `DB_PORT`, `DB_USER` and `DB_PASSWORD` in `Backend/.env` to match that server. The default MySQL port is 3306.

### 2. Backend

Create `Backend/.env` from `Backend/.env.example` and set `GEMINI_API_KEY`.

Windows (PowerShell or Git Bash):

```bash
cd Backend
python -m venv env
env/Scripts/python -m pip install -r requirements.txt
env/Scripts/python app.py
```

macOS and Linux:

```bash
cd Backend
python3 -m venv env
env/bin/python -m pip install -r requirements.txt
env/bin/python app.py
```

The server runs on http://localhost:5002. Restart it after every change in `.env`.

### 3. Frontend

In a second terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open http://localhost:5173.

## API

### `POST /api/chat`

Sends a message and returns the answer. Leave out `conversation_id` to start a new conversation.

```json
{
  "message": "still one-liner, but change the subject",
  "conversation_id": "4b0c1c5e-7f0e-4a55-9b0e-2f4d8a3d9c11"
}
```

Response:

```json
{
  "conversation_id": "4b0c1c5e-7f0e-4a55-9b0e-2f4d8a3d9c11",
  "answer": "..."
}
```

| Status | Meaning |
|---|---|
| 200 | The answer was created and saved |
| 400 | The message is missing, empty or longer than 10,000 characters |
| 404 | There is no conversation with this id |
| 500 | The database is not available |
| 502 | Gemini did not return an answer |

### `GET /api/conversations`

Returns all the conversations. The one with the latest message comes first, and `title` is the beginning of its first message.

```json
[
  {
    "conversation_id": "4b0c1c5e-7f0e-4a55-9b0e-2f4d8a3d9c11",
    "title": "Tell me a one-liner programming joke"
  }
]
```

### `GET /api/conversations/<conversation_id>/messages`

Returns the messages of one conversation from first to last, or 404 if it does not exist.

```json
[
  { "role": "user", "content": "Tell me a one-liner programming joke" },
  { "role": "assistant", "content": "..." }
]
```

### `DELETE /api/conversations/<conversation_id>`

Deletes a conversation and all of its messages, or returns 404 if it does not exist.

Errors are returned as `{ "error": "..." }`.

`Backend/Igent.postman_collection.json` contains all of these requests, ready to import into Postman.

## Database

| Table | Columns |
|---|---|
| `conversations` | `conversation_id` (UUID, primary key), `created_at` |
| `messages` | `message_id` (primary key), `conversation_id` (foreign key), `role`, `content`, `created_at` |

- `conversation_id` separates one conversation from another.
- `role` is `user` for messages the user sent and `assistant` for messages the chat created.
- A question and its answer are saved together, in one transaction.

To export the database with all the conversations into `Database/export.sql`, when it runs in Docker (in Git Bash, add `MSYS_NO_PATHCONV=1 ` before the command):

```bash
docker exec igent_mysql mysqldump -u igent_user -pigent_password --no-tablespaces --default-character-set=utf8mb4 --databases igent_db --result-file=/database/export.sql
```

## Security

- There is no sign-in, so anyone who can open the site sees all the saved chats. It is meant to run locally.
- Only the server calls Gemini. The browser never receives the API key.
- The key is stored in `Backend/.env`, which is listed in `.gitignore` and is not uploaded to GitHub.
