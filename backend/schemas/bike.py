from pydantic import BaseModel
from typing import Optional

class BikeRead(BaseModel):
    id: int
    brand: str
    models: str
    year: Optional[int] = None
    cylindree: Optional[int] = None
    image_url: Optional[str] = None
    description: Optional[str] = None

    class Config:
        from_attributes = True
