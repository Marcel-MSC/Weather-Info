from abc import ABC, abstractmethod
from typing import List
from ..models.weather_models import WeatherData

class AlertStrategy(ABC):
    """Interface para a estratégia de geração de alertas."""
    @abstractmethod
    def generate_alerts(self, current_weather: WeatherData, hourly_forecast: List[WeatherData]) -> List[str]:
        pass

class SugarcaneAlertStrategy(AlertStrategy):
    """Estratégia de alertas focada na cultura de cana-de-açúcar."""
    def generate_alerts(self, current_weather: WeatherData, hourly_forecast: List[WeatherData]) -> List[str]:
        alerts = []
        
        if current_weather.temperature > 35:
            alerts.append("🌡️ Temperatura elevada: risco de estresse térmico na cana.")
        elif current_weather.temperature < 10:
            alerts.append("❄️ Temperatura baixa: pode afetar o crescimento da cana.")
        
        if current_weather.humidity < 30:
            alerts.append("💧 Umidade baixa: pode ser necessário irrigação para a cana.")
        
        if current_weather.rain > 5:
            alerts.append("🌧️ Chuva intensa: pode atrasar a colheita da cana.")
        
        if current_weather.wind_speed > 15:
            alerts.append("💨 Ventos fortes: risco de tombamento da cana.")
        
        if hourly_forecast and min(h.temperature for h in hourly_forecast) < 5:
            alerts.append("❄️ Possibilidade de geada nas próximas horas, risco para a cana.")
            
        return alerts