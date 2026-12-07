FROM python:3.15-slim

# Playwright installs the Chromium build its own version expects, with the
# system libraries it needs, so the base image never has to match requirements.txt.
# Playwright's bundled Node.js needs libatomic on arm64.
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
WORKDIR /app
COPY requirements.txt .
RUN apt-get update \
  && apt-get install -y --no-install-recommends libatomic1 \
  && pip install --no-cache-dir -r requirements.txt \
  && playwright install --with-deps --only-shell chromium \
  && rm -rf /var/lib/apt/lists/*
COPY main.py .

# Print output immediately and run as an unprivileged user
ENV HOME=/tmp \
  PYTHONUNBUFFERED=1
USER nobody
CMD ["python", "main.py"]
