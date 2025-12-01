from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .models.weather_models import WeatherRequest, WeatherResponse, ErrorResponse
from .services.geocoding_service import GeocodingService
from .services.weather_facade_service import WeatherFacadeService
from .cache.redis_cache import RedisCache
from .config import config  # Importar a instância de configuração
from typing import Optional, Dict
import asyncio

app = FastAPI(
    title="Cana Weather API",
    description="API de previsão do tempo para produtores de cana-de-açúcar",
    version="1.0.0"
)

# Configurar CORS para desenvolvimento e produção
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://frontend:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configurar cache Redis
cache = RedisCache(host=config.REDIS_HOST)

# Instanciar serviços e a facade
geocoding_service = GeocodingService()
weather_facade_service = WeatherFacadeService(geocoding_service, cache)

@app.get("/")
async def root():
    return {"message": "Cana Weather API - Para produtores de cana-de-açúcar"}

@app.post("/weather", response_model=WeatherResponse, responses={400: {"model": ErrorResponse}, 500: {"model": ErrorResponse}})
async def get_weather(request: WeatherRequest):
    try:
        weather_data = await weather_facade_service.get_weather(request)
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
