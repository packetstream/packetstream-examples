FROM node:26-trixie-slim

# Playwright installs the Chromium build its own version expects, with the
# system libraries it needs, so the base image never has to match package.json
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev \
  && npx playwright install --with-deps --only-shell chromium \
  && npm cache clean --force \
  && rm -rf /var/lib/apt/lists/*
COPY index.js .

# Run as the unprivileged user that ships with the image
USER node
CMD ["node", "index.js"]
