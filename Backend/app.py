import os
from dotenv import load_dotenv

# חייב לרוץ לפני שאר ה-imports, כי הם קוראים מ-.env
load_dotenv()

from flask import Flask, jsonify
from flask_cors import CORS

from routes.chat_routes import chat_bp
from routes.conversation_routes import conversation_bp

app = Flask(__name__)

# רק אתר שרץ על המחשב הזה יכול לפנות לשרת
CORS(app, origins=[r'http://(localhost|127\.0\.0\.1):\d+$'])

app.register_blueprint(chat_bp, url_prefix='/api')
app.register_blueprint(conversation_bp, url_prefix='/api')


@app.get('/')
def home():
    return jsonify({'message': 'Igent API is running'})


if __name__ == '__main__':
    app.run(port=int(os.getenv('PORT', '5002')), debug=True)
