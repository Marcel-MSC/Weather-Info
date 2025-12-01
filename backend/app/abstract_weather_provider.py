from abc import ABC, abstractmethod
from .models.weather_models import WeatherResponse

class AbstractWeatherProvider(ABC):
    @abstractmethod
    async def get_weather_data(self, latitude: float, longitude: float, city: str) -> WeatherResponse:
        """Busca e retorna os dados meteorológicos de um provedor específico."""
        pass