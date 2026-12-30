from pydantic import BaseModel, Field

class ReviewRequest(BaseModel):
    code: str = Field(min_length=1, max_length=20000)
    language: str = "python"
   
class ReviewResponse(BaseModel):
    score: int = Field(ge=0, le=100)
    summary:str
    complexity: str
    bugs: list[str]
    suggestions: list[str]    