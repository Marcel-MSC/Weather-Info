import os

class AppConfig:
    """
    Classe Singleton para gerenciar as configurações da aplicação.
    Lê as configurações de variáveis de ambiente uma única vez.
    """
    _instance = None

    REDIS_HOST: str
    DEFAULT_WEATHER_PROVIDER: str

    def __new__(cls):
        if cls._instance is None:
            print("Criando instância de configuração...")
            cls._instance = super(AppConfig, cls).__new__(cls)
            # Carregar configurações
            cls._instance.REDIS_HOST = os.getenv("REDIS_HOST", "redis")
            cls._instance.DEFAULT_WEATHER_PROVIDER = os.getenv("DEFAULT_WEATHER_PROVIDER", "open_meteo")
        return cls._instance

    def __init__(self):
        # O __init__ será chamado toda vez, mas os atributos já estarão no _instance.
        pass

config = AppConfig()