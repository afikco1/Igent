from flask import Blueprint
from controllers.conversation_controller import ConversationController

conversation_bp = Blueprint('conversation', __name__)

conversation_bp.get('/conversations')(ConversationController.get_all)
conversation_bp.get('/conversations/<conversation_id>/messages')(ConversationController.get_messages)
conversation_bp.delete('/conversations/<conversation_id>')(ConversationController.delete)
