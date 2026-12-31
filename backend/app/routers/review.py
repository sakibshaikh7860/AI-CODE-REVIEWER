from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.review import Review
from app.schemas.review import (
    ReviewRequest, ReviewResponse, ReviewOut, GithubReviewRequest,
)
from app.services.gemini_service import review_code
from app.services.github_service import fetch_code

router = APIRouter(prefix="/reviews", tags=["Reviews"])

@router.post("", response_model=ReviewResponse)
def create_review(request: ReviewRequest, db: Session = Depends(get_db)):
    try:
        result = review_code(request)
    except Exception as e:
        print("Gemini error:", e)
        raise HTTPException(status_code=503, detail="AI review failed")

    db.add(Review(**request.model_dump(), **result.model_dump()))
    db.commit()
    return result

@router.post("/github", response_model=ReviewResponse)
def review_github(request: GithubReviewRequest, db: Session = Depends(get_db)):
    try:
        code = fetch_code(request.url)
        review_request = ReviewRequest(code=code, language=request.language)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid link or file is empty/too large")
    return create_review(review_request, db)

@router.get("", response_model=list[ReviewOut])
def list_reviews(db: Session = Depends(get_db)):
    query = select(Review).order_by(Review.id.desc()).limit(20)
    return db.scalars(query).all()