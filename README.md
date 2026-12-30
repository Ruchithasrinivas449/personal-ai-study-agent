An AI-powered career learning platform with personalized roadmaps, interactive quizzes, progress tracking, learning resources, and an AI mentor.
 # Personal AI Study Agent

A goal-first career learning platform that helps students follow structured career roadmaps, track learning progress, practice through quizzes, explore resources, and receive AI-powered learning guidance.

## Features

- Career-based learning roadmaps
- Step-by-step learning modules
- Topic completion tracking
- Practice question banks and quizzes
- Learning resources
- Learning analytics
- Project reviews
- Local AI mentor
- Account sessions

## Technologies

- Frontend: HTML, CSS, JavaScript
- Backend: Python
- Database: SQLite / PostgreSQL
- Testing: Python, Node.js, Playwright
- Deployment: Docker, Nginx

## Installation and Setup

### 1. Clone the repository

bash
git clone https://github.com/Ruchithasrinivas449/personal-ai-study-agent.git
cd personal-ai-study-agent


### 2. Install Python dependencies

bash
pip install -r requirements.txt


### 3. Run the frontend

bash
python -m http.server 8000


Open http://localhost:8000 in your browser.

### 4. Run the backend

Open another terminal in the project directory:

bash
python server.py


SQLite is used by default. PostgreSQL can be configured using the DATABASE_URL environment variable.

## Testing

Run backend tests:

bash
python -m unittest -v test_server.py


Run frontend and catalog tests:

bash
node test_catalog.js
node test_frontend.js


Run browser tests:

bash
npm install
npx playwright install chromium
npx playwright test


## Docker Deployment

The project includes Docker configuration.

bash
docker compose up --build


Configure the required environment variables and TLS certificates before production deployment.

## Future Improvements

- More personalized AI learning recommendations
- Additional career roadmaps
- Improved student progress analytics
- More interactive learning features

## Author
Ruchitha Srinivas

GitHub: https://github.com/Ruchithasrinivas449

Ruchitha Srinivas

GitHub: https://github.com/Ruchithasrinivas449
