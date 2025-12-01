from .abstract_weather_provider import AbstractWeatherProvider
from .open_meteo_provider import OpenMeteoProvider
# No futuro, você pode adicionar outros provedores aqui
# from .accuweather_provider import AccuWeatherProvider

class ProviderFactory:
    """
    Fábrica responsável por criar instâncias de provedores de clima.
    """
    @staticmethod
    def get_provider(provider_name: str) -> AbstractWeatherProvider:
        if provider_name == "open_meteo":
            return OpenMeteoProvider()
        # if provider_name == "accuweather":
        #     return AccuWeatherProvider()
        raise ValueError(f"Provedor '{provider_name}' não é suportado.")