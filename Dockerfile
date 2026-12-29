FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=5000

WORKDIR /app

COPY "AI_Call/AI_CALL (3)/AI_CALL/requirements.txt" ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

COPY "AI_Call/AI_CALL (3)/AI_CALL" ./app
WORKDIR /app/app

EXPOSE 5000

CMD ["sh", "-c", "gunicorn --bind 0.0.0.0:${PORT} app:app"]
