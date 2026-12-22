from uuid import uuid4

import mysql.connector
from flask import jsonify, request

from models.conversation_model import ConversationModel
from services.llm_service import LLMError, ask_llm

MAX_MESSAGE_LENGTH = 10_000


class ChatController:

    @staticmethod
    def chat():
        """
        מקבל:  message, ובשיחה קיימת גם conversation_id
        מחזיר: conversation_id ו-answer
        """
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            data = {}

        message = data.get('message')
        conversation_id = data.get('conversation_id')

        if not isinstance(message, str) or not message.strip():
            return jsonify({'error': 'Message is required'}), 400

        if len(message) > MAX_MESSAGE_LENGTH:
            return jsonify({
                'error': f'The message is too long. The limit is {MAX_MESSAGE_LENGTH:,} characters.'
            }), 400

        if conversation_id is not None and not isinstance(conversation_id, str):
            return jsonify({'error': 'conversation_id must be a string'}), 400

        try:
            # בלי מזהה זו שיחה חדשה, ולכן יוצרים לה מזהה
            is_new = conversation_id is None

            if is_new:
                conversation_id = str(uuid4())
            elif not ConversationModel.exists(conversation_id):
                return jsonify({'error': 'This conversation no longer exists. Start a new chat.'}), 404

            # קוראים מהמסד לפני הפנייה ל-Gemini, כדי לא לבזבז
            # פנייה כשהמסד לא זמין
            history = ConversationModel.get_messages(conversation_id)
            answer = ask_llm(history, message)
            ConversationModel.save_exchange(conversation_id, is_new, message, answer)

            return jsonify({'conversation_id': conversation_id, 'answer': answer})

        except LLMError as error:
            return jsonify({'error': str(error)}), 502

        except mysql.connector.Error as error:
            print(f'Database error: {error}')
            return jsonify({'error': 'Could not reach the database. Check that MySQL is running.'}), 500

        except Exception as error:
            print(f'Unexpected error: {error!r}')
            return jsonify({'error': 'Something went wrong on the server. Try again.'}), 500
