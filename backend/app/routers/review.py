from fastapi import APIRouter, HTTPException
from app.schemas.review import ReviewRequest, ReviewResponse
from app.services.gemini_service import review_code

router = APIRouter(prefix="/reviews", tags=["Reviews"])

@router.post("", response_model=ReviewResponse)
def create_review(request: ReviewRequest):
    try:
        return review_code(request)
    except Exception as e:
        print("Gemini error:", e)
        raise HTTPException(status_code=503, detail="AI review failed")