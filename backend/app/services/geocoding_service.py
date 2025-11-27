import httpx
from typing import Tuple, Optional

class GeocodingService:
    def __init__(self):
        self.base_url = "https://geocoding-api.open-meteo.com/v1/search"
    
    async def get_coordinates(self, city: str) -> Tuple[float, float, str]:
        async with httpx.AsyncClient(timeout=30.0) as client:  # Aumentar timeout
            params = {
                "name": city,
                "count": 1,
                "language": "pt",
                "format": "json"
            }
            
            try:
                response = await client.get(self.base_url, params=params)
                response.raise_for_status()
                
                data = response.json()
                
                if not data.get("results"):
                    raise ValueError(f"Cidade '{city}' não encontrada. Tente incluir o estado (ex: 'Ribeirão Preto, SP')")
                
                result = data["results"][0]
                return result["latitude"], result["longitude"], result["name"]
            
            except httpx.TimeoutException:
                raise ValueError("Tempo limite excedido ao buscar coordenadas. Tente novamente.")
            except httpx.RequestError as e:
                raise ValueError(f"Erro de conexão: {str(e)}")