from fastapi import FastAPI
from app.routers import review
from app.db.database import engine, Base
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)   

app = FastAPI(title="Code Review API")
app.add_middleware(CORSMiddleware, 
                   allow_origins=["http://localhost:5173"], 
                   allow_methods=["*"],  
                   allow_headers=["*"],
                   )
app.include_router(review.router)

@app.get("/health")
def health_check():
    return {"status": "ok"}