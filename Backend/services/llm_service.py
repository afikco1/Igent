import os

from google import genai
from google.genai import errors, types

MODEL = os.getenv('GEMINI_MODEL', 'gemini-3.5-flash-lite')

SYSTEM_INSTRUCTION = """
You are Igent, a friendly and professional AI assistant.

Rules:

1. Answer in the language the user writes in.
2. Be clear and to the point. Give more detail when it helps.
3. Use Markdown for lists, tables and code when it makes the answer easier to read.
4. If you are not sure about something, say so.
5. If you are asked who you are, say you are Igent, an AI assistant that runs on Google Gemini.
"""

# במסד התפקיד של הצ'אט הוא assistant, ואצל Gemini הוא נקרא model
GEMINI_ROLES = {'user': 'user', 'assistant': 'model'}

# ה-client נוצר בפנייה הראשונה, כדי שהשרת יעלה גם כשחסר מפתח
client = None


class LLMError(Exception):
    """שגיאה מ-Gemini, עם הודעה שאפשר להציג למשתמש."""


def get_client():
    global client

    if client is None:
        api_key = os.getenv('GEMINI_API_KEY', '').strip()
        if not api_key:
            raise LLMError('The Gemini API key is missing. Add it to Backend/.env and restart the server.')

        client = genai.Client(
            api_key=api_key,
            http_options=types.HttpOptions(
                timeout=60_000,
                # עומס רגעי אצל Gemini: מנסים שוב לפני שמוותרים
                retry_options=types.HttpRetryOptions(
                    attempts=3,
                    http_status_codes=[500, 502, 503, 504]
                )
            )
        )

    return client


def ask_llm(history, message):
    """
    שולח ל-Gemini את כל השיחה עד עכשיו ואת ההודעה החדשה.

    המודל לא זוכר שיחות קודמות בעצמו,
    ולכן ההקשר נשלח מחדש בכל פנייה.
    """
    contents = [
        types.Content(
            role=GEMINI_ROLES[item['role']],
            parts=[types.Part(text=item['content'])]
        )
        for item in [*history, {'role': 'user', 'content': message}]
    ]

    gemini = get_client()

    try:
        response = gemini.models.generate_content(
            model=MODEL,
            contents=contents,
            config=types.GenerateContentConfig(system_instruction=SYSTEM_INSTRUCTION)
        )
    except errors.APIError as error:
        print(f'Gemini error {error.code}: {error.message}')
        raise LLMError(describe_api_error(error)) from error
    except Exception as error:
        # כל שגיאה אחרת כאן היא בעיית תקשורת, למשל אין אינטרנט
        print(f'Gemini connection error: {error!r}')
        raise LLMError('Could not reach Gemini. Check the internet connection and try again.') from error

    if not response.text:
        raise LLMError('Gemini did not answer this message. Try wording it differently.')

    return response.text


def describe_api_error(error):
    message = error.message or ''

    if error.code in (401, 403) or 'API key' in message:
        return 'Gemini did not accept the API key. Check it in Backend/.env and restart the server.'
    if error.code == 404:
        return f'Gemini does not have a model named {MODEL}. Check GEMINI_MODEL in Backend/.env.'
    if error.code == 429:
        return 'The Gemini message limit was reached. Wait a while before the next message.'

    return 'Gemini is not available right now. Try again in a moment.'
