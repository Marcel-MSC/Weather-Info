from pydantic import BaseModel
from typing import Optional, List

class WeatherRequest(BaseModel):
    city: str

class WeatherData(BaseModel):
    temperature: float
    apparent_temperature: float
    humidity: float
    precipitation: float
    rain: float
    wind_speed: float
    wind_direction: float
    soil_temperature: Optional[float] = None
    soil_moisture: Optional[float] = None

class WeatherResponse(BaseModel):
    city: str
    latitude: float
    longitude: float
    current_weather: WeatherData
    hourly_forecast: List[WeatherData]
    alerts: List[str] = []

class ErrorResponse(BaseModel):
    error: str
    details: Optional[str] = None