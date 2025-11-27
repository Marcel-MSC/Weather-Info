export interface WeatherData {
    temperature: number;
    apparent_temperature: number;
    humidity: number;
    precipitation: number;
    rain: number;
    wind_speed: number;
    wind_direction: number;
    soil_temperature?: number;
    soil_moisture?: number;
  }
  
  export interface WeatherResponse {
    city: string;
    latitude: number;
    longitude: number;
    current_weather: WeatherData;
    hourly_forecast: WeatherData[];
    alerts: string[];
  }