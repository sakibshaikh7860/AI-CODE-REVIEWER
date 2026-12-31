from pydantic import BaseModel, Field
from datetime import datetime

class ReviewRequest(BaseModel):
    code: str = Field(min_length=1, max_length=20000)
    language: str = "python"
   
class ReviewResponse(BaseModel):
    score: int = Field(ge=0, le=100)
    summary:str
    complexity: str
    bugs: list[str]
    suggestions: list[str]    
    
class ReviewOut(ReviewResponse):
    id: int
    code: str
    language: str
    created_at: datetime
    
class GithubReviewRequest(BaseModel):
    url: str 
    language: str = "python"    