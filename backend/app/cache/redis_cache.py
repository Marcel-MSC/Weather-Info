import redis
import json
from typing import Optional

class RedisCache:
    def __init__(self, host: str = "redis", port: int = 6379, ttl: int = 900):  # 15 minutos
        self.redis_client = redis.Redis(host=host, port=port, decode_responses=True)
        self.ttl = ttl
    
    def get(self, key: str) -> Optional[dict]:
        cached = self.redis_client.get(key)
        if cached:
            return json.loads(cached)
        return None
    
    def set(self, key: str, value: dict) -> None:
        self.redis_client.setex(key, self.ttl, json.dumps(value))