from pydantic import BaseModel
from datetime import datetime

class BPCreate(BaseModel):
    systolic: int
    diastolic: int
    pulse: int

class BPResponse(BaseModel):
    id: int
    systolic: int
    diastolic: int
    pulse: int
    created_at: datetime

    class Config:
        from_attributes = True
