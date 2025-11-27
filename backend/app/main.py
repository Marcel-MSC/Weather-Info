from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .models.weather_models import WeatherRequest, WeatherResponse, ErrorResponse
from .services.geocoding_service import GeocodingService
from .services.weather_service import WeatherService
import time
from typing import Optional, Dict
import asyncio

app = FastAPI(
    title="Cana Weather API",
    description="API de previsão do tempo para produtores de cana-de-açúcar",
    version="1.0.0"
)

# Configurar CORS para desenvolvimento
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

geocoding_service = GeocodingService()
weather_service = WeatherService()

# Cache simples em memória (substitui Redis)
class MemoryCache:
    def __init__(self):
        self._cache: Dict[str, dict] = {}
        self._timestamps: Dict[str, float] = {}
    
    def get(self, key: str) -> Optional[dict]:
        if key in self._cache:
            # Verificar se o cache expirou (15 minutos)
            if time.time() - self._timestamps[key] < 900:  # 900 segundos = 15 minutos
                return self._cache[key]
            else:
                # Remover item expirado
                del self._cache[key]
                del self._timestamps[key]
        return None
    
    def set(self, key: str, value: dict) -> None:
        self._cache[key] = value
        self._timestamps[key] = time.time()

cache = MemoryCache()

@app.get("/")
async def root():
    return {"message": "Cana Weather API - Para produtores de cana-de-açúcar"}

@app.post("/weather", response_model=WeatherResponse, responses={400: {"model": ErrorResponse}, 500: {"model": ErrorResponse}})
async def get_weather(request: WeatherRequest):
    try:
        # Verificar cache em memória
        cache_key = f"weather:{request.city.lower().strip()}"
        cached_data = cache.get(cache_key)
        if cached_data:
            print(f"Cache hit para: {request.city}")
            return WeatherResponse(**cached_data)
        
        print(f"Buscando dados para: {request.city}")
        
        # Obter coordenadas
        latitude, longitude, city_name = await geocoding_service.get_coordinates(request.city)
        
        # Obter dados do tempo
        weather_data = await weather_service.get_weather_data(latitude, longitude, city_name)
        
        # Cache em memória
        cache.set(cache_key, weather_data.dict())
        
        return weather_data
    
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        print(f"Erro detalhado: {str(e)}")  # Log para debug
        raise HTTPException(status_code=500, detail=f"Erro interno do servidor: {str(e)}")

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.get("/test/{city}")
async def test_city(city: str):
    """Rota de teste para verificar se a API está funcionando"""
    try:
        latitude, longitude, city_name = await geocoding_service.get_coordinates(city)
        return {
            "city": city,
            "coordinates": {
                "latitude": latitude,
                "longitude": longitude,
                "found_name": city_name
            },
            "status": "success"
        }
    except Exception as e:
        return {
            "city": city,
            "error": str(e),
            "status": "error"
        }