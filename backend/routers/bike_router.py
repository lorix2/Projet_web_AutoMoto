from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..db import get_db
from ..auth import verify_current_user
from ..schemas.bike import BikeRead
from ..services.bike_services import get_all_bikes

router = APIRouter(prefix="/bikes", tags=["bikes"])

@router.get("/", response_model=List[BikeRead])
def read_bikes(
    db: Session = Depends(get_db),
    current_user_id: int = Depends(verify_current_user),
):
    return get_all_bikes(db)
