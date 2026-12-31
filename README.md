# AI Code Reviewer
FastAPI, PostgreSQL, Gemini API, Docker, React

## Features
- AI review, bugs, complexity, suggestions, quality score
- Review from a public GitHub file link
- Review history

## Run backend
1. Copy `backend/.env.example` to `backend/.env` and add your Gemini key
2. `docker compose up -d --build`
3. Open http://127.0.0.1:8000/docs