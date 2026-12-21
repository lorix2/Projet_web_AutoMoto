from sqlalchemy.orm import Session
from ..models.bike import Bike

def get_all_bikes(db: Session):
    return db.query(Bike).all()

def create_bike(db: Session, bike_data: BikeCreate):
    new_bike = Bike(**bike_data.model_dump())
    db.add(new_bike)
    db.commit()
    db.refresh(new_bike)
    return new_bike