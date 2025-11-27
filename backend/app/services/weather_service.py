import httpx
from typing import List
from ..models.weather_models import WeatherData, WeatherResponse

class WeatherService:
    def __init__(self):
        self.base_url = "https://api.open-meteo.com/v1/forecast"
    
    async def get_weather_data(self, latitude: float, longitude: float, city: str) -> WeatherResponse:
        async with httpx.AsyncClient(timeout=30.0) as client:  # Aumentar timeout
            params = {
                "latitude": latitude,
                "longitude": longitude,
                "current": [
                    "temperature_2m", "apparent_temperature", "relative_humidity_2m",
                    "precipitation", "rain", "wind_speed_10m", "wind_direction_10m"
                ],
                "hourly": [
                    "temperature_2m", "apparent_temperature", "relative_humidity_2m",
                    "precipitation", "rain", "wind_speed_10m", "wind_direction_10m",
                    "soil_temperature_0cm", "soil_moisture_0_1cm"
                ],
                "forecast_days": 1,
                "timezone": "auto"
            }
            
            try:
                response = await client.get(self.base_url, params=params)
                response.raise_for_status()
                
                data = response.json()
                
                # Processar dados atuais
                current = data["current"]
                current_weather = WeatherData(
                    temperature=current.get("temperature_2m", 0),
                    apparent_temperature=current.get("apparent_temperature", 0),
                    humidity=current.get("relative_humidity_2m", 0),
                    precipitation=current.get("precipitation", 0),
                    rain=current.get("rain", 0),
                    wind_speed=current.get("wind_speed_10m", 0),
                    wind_direction=current.get("wind_direction_10m", 0)
                )
                
                # Processar previsão horária (próximas 12 horas)
                hourly = data["hourly"]
                hourly_forecast = []
                
                for i in range(min(12, len(hourly["time"]))):  # Máximo 12 horas
                    hourly_data = WeatherData(
                        temperature=hourly["temperature_2m"][i] if i < len(hourly["temperature_2m"]) else 0,
                        apparent_temperature=hourly["apparent_temperature"][i] if i < len(hourly["apparent_temperature"]) else 0,
                        humidity=hourly["relative_humidity_2m"][i] if i < len(hourly["relative_humidity_2m"]) else 0,
                        precipitation=hourly["precipitation"][i] if i < len(hourly["precipitation"]) else 0,
                        rain=hourly["rain"][i] if i < len(hourly["rain"]) else 0,
                        wind_speed=hourly["wind_speed_10m"][i] if i < len(hourly["wind_speed_10m"]) else 0,
                        wind_direction=hourly["wind_direction_10m"][i] if i < len(hourly["wind_direction_10m"]) else 0,
                        soil_temperature=hourly.get("soil_temperature_0cm", [None] * 12)[i] if i < len(hourly.get("soil_temperature_0cm", [])) else None,
                        soil_moisture=hourly.get("soil_moisture_0_1cm", [None] * 12)[i] if i < len(hourly.get("soil_moisture_0_1cm", [])) else None
                    )
                    hourly_forecast.append(hourly_data)
                
                # Gerar alertas para produtores
                alerts = self._generate_alerts(current_weather, hourly_forecast)
                
                return WeatherResponse(
                    city=city,
                    latitude=latitude,
                    longitude=longitude,
                    current_weather=current_weather,
                    hourly_forecast=hourly_forecast,
                    alerts=alerts
                )
            
            except httpx.TimeoutException:
                raise Exception("Tempo limite excedido ao buscar dados meteorológicos.")
            except httpx.RequestError as e:
                raise Exception(f"Erro de conexão com serviço meteorológico: {str(e)}")
    
    def _generate_alerts(self, current_weather: WeatherData, hourly_forecast: List[WeatherData]) -> List[str]:
        alerts = []
        
        # Alertas de temperatura
        if current_weather.temperature > 35:
            alerts.append("🌡️ Temperatura elevada: risco de estresse térmico na cana")
        elif current_weather.temperature < 10:
            alerts.append("❄️ Temperatura baixa: pode afetar o crescimento")
        
        # Alertas de umidade
        if current_weather.humidity < 30:
            alerts.append("💧 Umidade baixa: pode ser necessário irrigação")
        elif current_weather.humidity > 80:
            alerts.append("💦 Umidade alta: risco de doenças fúngicas")
        
        # Alertas de chuva
        if current_weather.rain > 5:
            alerts.append("🌧️ Chuva intensa: pode atrasar a colheita")
        
        # Alertas de vento
        if current_weather.wind_speed > 15:
            alerts.append("💨 Ventos fortes: pode causar tombamento")
        
        # Verificar previsão de geada
        min_temp = min([hour.temperature for hour in hourly_forecast])
        if min_temp < 5:
            alerts.append("❄️ Possibilidade de geada nas próximas horas")
        
        return alerts