from ..models.weather_models import WeatherResponse, WeatherRequest
from .geocoding_service import GeocodingService
from ..provider_factory import ProviderFactory
from ..cache.redis_cache import RedisCache
from ..config import config  # Importar a instância de configuração

class WeatherFacadeService:
    """
    Facade para orquestrar a obtenção de dados meteorológicos.
    Encapsula a lógica de cache, geocodificação e busca de dados meteorológicos.
    """
    def __init__(
        self,
        geocoding_service: GeocodingService,
        cache: RedisCache
    ):
        self._geocoding_service = geocoding_service
        self._cache = cache

    async def get_weather(self, request: WeatherRequest) -> WeatherResponse:
        """
        Orquestra a busca de dados meteorológicos para uma cidade.
        1. Verifica o cache.
        2. Se não houver cache, busca as coordenadas.
        3. Busca os dados meteorológicos.
        4. Armazena o resultado em cache.
        """
        cache_key = f"weather:{request.city.lower().strip()}"
        cached_data = self._cache.get(cache_key)
        if cached_data:
            print(f"Cache hit para: {request.city}")
            return WeatherResponse(**cached_data)

        print(f"Buscando dados para: {request.city}")

        latitude, longitude, city_name = await self._geocoding_service.get_coordinates(request.city)
        
        # Usar a fábrica para obter o provedor e buscar os dados
        provider = ProviderFactory.get_provider(config.DEFAULT_WEATHER_PROVIDER)
        weather_data = await provider.get_weather_data(latitude, longitude, city_name)

        self._cache.set(cache_key, weather_data.dict())
        return weather_data
