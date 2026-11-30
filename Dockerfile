# One image: builds the React dashboard, then serves it and the API with Django.
FROM node:20-alpine AS web
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend ./
RUN npm run build

FROM python:3.12-slim
WORKDIR /app/backend
ENV PYTHONUNBUFFERED=1 PORT=7860 DJANGO_DEBUG=0
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY backend .
COPY --from=web /app/frontend/dist /app/frontend/dist
RUN useradd -m app && chown -R app /app
USER app
EXPOSE 7860
# Create the database, load the Algiers demo (runs the zoning engine once) and start the server.
# Zone generation takes about 20 s, hence the long worker timeout.
CMD python manage.py migrate --noinput && python manage.py seed_demo && \
    gunicorn mobilis.wsgi --bind 0.0.0.0:${PORT} --workers 1 --threads 4 --timeout 300
