# Personal AI Study Agent

A goal-first career learning prototype with roadmaps, topic completion, 30-question practice banks, quizzes, resources, account sessions, analytics, project review, and a local AI mentor.

## Run the frontend

```powershell
python -m http.server 8000 --directory "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent"
```

Open `http://localhost:8000`.

## Run the API

```powershell
python "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\server.py"
```

The API uses SQLite by default. Set `DATABASE_URL` to use PostgreSQL and install `requirements.txt`.

```powershell
pip install -r "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\requirements.txt"
```

## Test

```powershell
python -m unittest -v "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\test_server.py"
```

Run frontend/catalog checks:

```powershell
node "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\test_catalog.js"
node "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\test_frontend.js"
```

Run security and dependency audits:

```powershell
python -m pip_audit -r "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\requirements.txt"
npm.cmd audit --prefix "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent"
```

Run browser interaction tests:

```powershell
npm.cmd install --prefix "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent"
npx.cmd playwright install chromium
npx.cmd playwright test --config="C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\playwright.config.js"
```

Run migrations:

```powershell
python "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\migrate.py"
```

## Docker production stack

Place TLS certificates in `certs/fullchain.pem` and `certs/privkey.pem`, then run:

```powershell
docker compose -f "C:\Users\ashas\OneDrive\Desktop\Projects\Personal ai study agent\docker-compose.yml" up --build
```

The stack includes PostgreSQL, the API, the static frontend, and HTTPS Nginx.

## Production notes

- Copy `.env.example` to `.env` and provide secrets through your hosting environment.
- PostgreSQL is supported through `DATABASE_URL`.
- Use HTTPS and a production reverse proxy.
- Configure `ALLOWED_ORIGINS`.
- Configure `AI_PROVIDER_URL`, `AI_API_KEY`, `AI_MODEL`, and `AI_COST_PER_CALL` for a real AI provider.
- Configure SMTP variables for verification and password-reset emails.
- Set `APP_PUBLIC_URL` to the public HTTPS frontend URL for email links.
- Set `COOKIE_SECURE=1` only when the API is served over HTTPS.
- `DEV_AUTH_TOKENS=1` exposes reset/verification tokens only for local testing.
- Verified previous-year questions must be imported through the admin API with a source URL and reviewer.
