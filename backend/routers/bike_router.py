from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from ..db import get_db
from ..auth import verify_current_user
from ..models.user import User  # adapte le chemin si ton modèle User est ailleurs
from ..schemas.bike import BikeRead, BikeCreate
from ..services.bike_services import (
    get_all_bikes,
    create_bike as create_bike_service,
)

router = APIRouter(prefix="/bikes", tags=["bikes"])

@router.get("/", response_model=List[BikeRead])
def read_bikes(
    db: Session = Depends(get_db),
    current_user_id: int = Depends(verify_current_user),
):
    return get_all_bikes(db)

@router.post("/", response_model=BikeRead, status_code=status.HTTP_201_CREATED)
def create_bike(
    bike: BikeCreate,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(verify_current_user),
):
    # Vérification du rôle admin côté backend
    user = db.query(User).filter(User.id == current_user_id).first()
    if not user or user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Action réservée aux administrateurs.",
        )

    return create_bike_service(db, bike)
