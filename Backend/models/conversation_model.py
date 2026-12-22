from config.db import get_connection


class ConversationModel:

    @staticmethod
    def get_all():
        """
        מחזיר את כל השיחות, מהפעילה האחרונה לישנה ביותר.

        הכותרת של שיחה היא תחילת ההודעה הראשונה בה.
        """
        connection = get_connection()
        try:
            cursor = connection.cursor(dictionary=True)
            cursor.execute(
                """
                SELECT m.conversation_id, LEFT(m.content, 100) AS title
                FROM messages AS m
                JOIN (
                    SELECT MIN(message_id) AS first_id, MAX(message_id) AS last_id
                    FROM messages
                    GROUP BY conversation_id
                ) AS edges ON m.message_id = edges.first_id
                ORDER BY edges.last_id DESC
                """
            )
            return cursor.fetchall()
        finally:
            connection.close()

    @staticmethod
    def exists(conversation_id):
        connection = get_connection()
        try:
            cursor = connection.cursor()
            cursor.execute(
                "SELECT conversation_id FROM conversations WHERE conversation_id = %s",
                (conversation_id,)
            )
            return cursor.fetchone() is not None
        finally:
            connection.close()

    @staticmethod
    def get_messages(conversation_id):
        """מחזיר את כל ההודעות של השיחה, מהישנה לחדשה."""
        connection = get_connection()
        try:
            cursor = connection.cursor(dictionary=True)
            cursor.execute(
                "SELECT role, content FROM messages WHERE conversation_id = %s ORDER BY message_id",
                (conversation_id,)
            )
            return cursor.fetchall()
        finally:
            connection.close()

    @staticmethod
    def delete(conversation_id):
        """
        מוחק שיחה, ומחזיר False אם היא לא קיימת.

        ההודעות שלה נמחקות לבד, בזכות ON DELETE CASCADE.
        """
        connection = get_connection()
        try:
            cursor = connection.cursor()
            cursor.execute(
                "DELETE FROM conversations WHERE conversation_id = %s",
                (conversation_id,)
            )
            connection.commit()
            return cursor.rowcount > 0
        finally:
            connection.close()

    @staticmethod
    def save_exchange(conversation_id, is_new, user_message, answer):
        """
        שומר שאלה ותשובה יחד, ב-commit אחד.

        אם משהו נכשל באמצע שום דבר לא נשמר,
        ולכן אין במסד שאלה שנשארה בלי תשובה.
        """
        connection = get_connection()
        try:
            cursor = connection.cursor()

            if is_new:
                cursor.execute(
                    "INSERT INTO conversations (conversation_id) VALUES (%s)",
                    (conversation_id,)
                )

            cursor.executemany(
                "INSERT INTO messages (conversation_id, role, content) VALUES (%s, %s, %s)",
                [
                    (conversation_id, 'user', user_message),
                    (conversation_id, 'assistant', answer),
                ]
            )
            connection.commit()
        finally:
            # סגירה בלי commit מבטלת את מה שלא נשמר
            connection.close()
