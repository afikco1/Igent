from flask import jsonify

from models.conversation_model import ConversationModel

DATABASE_ERROR = 'Could not reach the database. Check that MySQL is running.'


class ConversationController:

    @staticmethod
    def get_all():
        try:
            return jsonify(ConversationModel.get_all())
        except Exception as error:
            print(f'Database error: {error}')
            return jsonify({'error': DATABASE_ERROR}), 500

    @staticmethod
    def get_messages(conversation_id):
        try:
            if not ConversationModel.exists(conversation_id):
                return jsonify({'error': 'This conversation no longer exists.'}), 404

            return jsonify(ConversationModel.get_messages(conversation_id))
        except Exception as error:
            print(f'Database error: {error}')
            return jsonify({'error': DATABASE_ERROR}), 500

    @staticmethod
    def delete(conversation_id):
        try:
            if not ConversationModel.delete(conversation_id):
                return jsonify({'error': 'This conversation no longer exists.'}), 404

            return jsonify({'message': 'Conversation deleted'})
        except Exception as error:
            print(f'Database error: {error}')
            return jsonify({'error': DATABASE_ERROR}), 500
