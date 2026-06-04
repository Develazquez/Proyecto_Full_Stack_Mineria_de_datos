from pydantic import BaseModel, Field

class GameFeatures(BaseModel):
    developer: str = Field(..., description="Nombre del desarrollador")
    publisher: str = Field(..., description="Nombre del publicador")
    price: float = Field(0.0, description="Precio final")
    initialprice: float = Field(0.0, description="Precio inicial")
    discount: float = Field(0.0, description="Descuento en porcentaje")
    average_forever: float = Field(0.0, description="Tiempo promedio de juego total")
    ccu: int = Field(0, description="Concurrent users post-lanzamiento")

class RegressionResponse(BaseModel):
    predicted_owners: float
    message: str

class ClassificationResponse(BaseModel):
    is_highly_successful: bool
    probability: float
    message: str
