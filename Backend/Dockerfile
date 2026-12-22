FROM python:3.13-slim
WORKDIR /app

# הדפסות ושגיאות מופיעות מיד ב-docker compose logs
ENV PYTHONUNBUFFERED=1

# קודם רק רשימת ההתקנות, כדי שלא יותקנו מחדש בכל שינוי בקוד
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5002

# 0.0.0.0 מאפשר גישה לשרת מחוץ לקונטיינר
CMD ["flask", "--app", "app", "run", "--host", "0.0.0.0", "--port", "5002"]
