from sqlalchemy import Column, Integer, String
from ..config import Base

class Moto(Base):
    __tablename__ = "Motos"
    id = Column(Interger, primary_key=True, index=True)
    brand = Column(String, nullable=False)
    models = Column(String, nullable=False)
    cylindree = Column(Integer, nullable=True)
    image_url = Column(String, nullable=True)
    description = Column(String, nullable=True)

