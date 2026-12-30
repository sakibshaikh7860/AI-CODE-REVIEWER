from fastapi import FastAPI
from app.routers import review
from app.db.database import engine, Base

Base.metadata.create_all(bind=engine)   

app = FastAPI(title="Code Review API")
app.include_router(review.router)

@app.get("/health")
def health_check():
    return {"status": "ok"}