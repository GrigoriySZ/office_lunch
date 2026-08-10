# какой образ мы используем
FROM python:3.11-slim

# настройка рабочей директории внутри контейнера
WORKDIR /app

# что мы копируем в контейнер и куда
COPY requirements.txt .

# Устанавливаем зависимости (RUN-запускает операцию)
## Для установки с кэшем
RUN pip install -r requirements.txt 
## Для установки без кэшем для облегчения образа
RUN pip install --no-cache-dir -r requirements.txt

# Копируем наши файлы с кодом
COPY . .

# Открывем порт для работы FastAPI
EXPOSE 8000

# Выполнение при старте контейнера (CMD)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]