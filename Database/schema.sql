-- ============================================================
--  Igent  |  MySQL 8
--  schema.sql - יצירת מסד הנתונים והטבלאות
--
--  ב-Docker הקובץ רץ לבד בהפעלה הראשונה.
--  בלי Docker: מריצים אותו פעם אחת, למשל ב-MySQL Workbench
-- ============================================================

-- בלי השורה הזאת עברית עלולה להישמר כג'יבריש
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS igent_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE igent_db;

-- ------------------------------------------------------------
-- שיחות: שורה אחת לכל שיחה, עם מזהה ייחודי (UUID)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS conversations (
    conversation_id CHAR(36)  NOT NULL PRIMARY KEY,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- הודעות: כל הודעה שייכת לשיחה אחת.
-- role מבחין בין הודעה של המשתמש להודעה של הצ'אט.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS messages (
    message_id      INT                       NOT NULL AUTO_INCREMENT PRIMARY KEY,
    conversation_id CHAR(36)                  NOT NULL,
    role            ENUM('user', 'assistant') NOT NULL,
    content         MEDIUMTEXT                NOT NULL,
    created_at      TIMESTAMP                 NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_message_conversation
        FOREIGN KEY (conversation_id)
        REFERENCES conversations (conversation_id)
        ON DELETE CASCADE
);
