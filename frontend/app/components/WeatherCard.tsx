import { WeatherResponse } from '../types/weather';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  CloudRain, 
  Sprout,
  AlertTriangle,
  MapPin,
  Navigation
} from 'lucide-react';

interface WeatherCardProps {
  data: WeatherResponse;
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const { current_weather, alerts, city, latitude, longitude } = data;

  const getTemperatureColor = (temp: number) => {
    if (temp < 15) return 'text-blue-600';
    if (temp > 30) return 'text-red-600';
    return 'text-green-600';
  };

  const getHumidityColor = (humidity: number) => {
    if (humidity < 40) return 'text-yellow-600';
    if (humidity > 70) return 'text-blue-600';
    return 'text-green-600';
  };

  const getCardColor = (type: string) => {
    switch(type) {
      case 'temperature': return 'from-orange-50 to-orange-100 border-orange-200';
      case 'humidity': return 'from-blue-50 to-blue-100 border-blue-200';
      case 'precipitation': return 'from-cyan-50 to-cyan-100 border-cyan-200';
      case 'wind': return 'from-purple-50 to-purple-100 border-purple-200';
      default: return 'from-gray-50 to-gray-100 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Cabeçalho com Localização */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <MapPin className="h-6 w-6 text-green-600" />
          <h1 className="text-3xl font-bold text-gray-800">
            {city}
          </h1>
        </div>
        <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
          <span>Lat: {latitude.toFixed(4)}</span>
          <span>Long: {longitude.toFixed(4)}</span>
        </div>
        <p className="text-gray-600 mt-2">Condições atuais para o cultivo de cana-de-açúcar</p>
      </div>

      {/* Alertas */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800 flex items-center justify-center gap-3">
            <AlertTriangle className="h-6 w-6 text-yellow-500" />
            Alertas para a Cultura
          </h3>
          <div className="grid gap-3">
            {alerts.map((alert, index) => (
              <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-yellow-800 text-center shadow-sm">
                {alert}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dados Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Temperatura */}
        <div className={`bg-gradient-to-br rounded-2xl p-6 border-2 text-center shadow-lg ${getCardColor('temperature')}`}>
          <Thermometer className="h-10 w-10 text-orange-500 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-700 mb-2 text-lg">Temperatura</h3>
          <p className={`text-3xl font-bold mb-1 ${getTemperatureColor(current_weather.temperature)}`}>
            {current_weather.temperature}°C
          </p>
          <p className="text-sm text-gray-600">
            Sensação: {current_weather.apparent_temperature}°C
          </p>
        </div>

        {/* Umidade */}
        <div className={`bg-gradient-to-br rounded-2xl p-6 border-2 text-center shadow-lg ${getCardColor('humidity')}`}>
          <Droplets className="h-10 w-10 text-blue-500 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-700 mb-2 text-lg">Umidade</h3>
          <p className={`text-3xl font-bold mb-1 ${getHumidityColor(current_weather.humidity)}`}>
            {current_weather.humidity}%
          </p>
          <p className="text-sm text-gray-600">
            {current_weather.humidity < 40 ? 'Baixa' : current_weather.humidity > 70 ? 'Alta' : 'Ideal'}
          </p>
        </div>

        {/* Precipitação */}
        <div className={`bg-gradient-to-br rounded-2xl p-6 border-2 text-center shadow-lg ${getCardColor('precipitation')}`}>
          <CloudRain className="h-10 w-10 text-cyan-500 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-700 mb-2 text-lg">Precipitação</h3>
          <p className="text-3xl font-bold text-gray-800 mb-1">
            {current_weather.precipitation}mm
          </p>
          <p className="text-sm text-gray-600">
            Chuva: {current_weather.rain}mm
          </p>
        </div>

        {/* Vento */}
        <div className={`bg-gradient-to-br rounded-2xl p-6 border-2 text-center shadow-lg ${getCardColor('wind')}`}>
          <Wind className="h-10 w-10 text-purple-500 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-700 mb-2 text-lg">Vento</h3>
          <p className="text-3xl font-bold text-gray-800 mb-1">
            {current_weather.wind_speed} km/h
          </p>
          <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
            <Navigation className="h-4 w-4" style={{ transform: `rotate(${current_weather.wind_direction}deg)` }} />
            Direção: {current_weather.wind_direction}°
          </p>
        </div>
      </div>

      {/* Recomendações */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-8 border-2 border-green-200 shadow-lg">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center justify-center gap-3">
          <Sprout className="h-6 w-6 text-green-600" />
          Recomendações para a Cana-de-Açúcar
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          {current_weather.temperature > 35 && (
            <div className="bg-white/50 rounded-lg p-4 border border-orange-200">
              <p className="font-semibold text-orange-800 mb-1">🌡️ Temperatura Elevada</p>
              <p>Considerar irrigação suplementar devido às altas temperaturas</p>
            </div>
          )}
          {current_weather.humidity < 40 && (
            <div className="bg-white/50 rounded-lg p-4 border border-yellow-200">
              <p className="font-semibold text-yellow-800 mb-1">💧 Umidade Baixa</p>
              <p>Monitorar necessidade de irrigação complementar</p>
            </div>
          )}
          {current_weather.humidity > 80 && (
            <div className="bg-white/50 rounded-lg p-4 border border-blue-200">
              <p className="font-semibold text-blue-800 mb-1">💦 Umidade Alta</p>
              <p>Atenção para doenças fúngicas como ferrugem</p>
            </div>
          )}
          {current_weather.rain > 5 && (
            <div className="bg-white/50 rounded-lg p-4 border border-cyan-200">
              <p className="font-semibold text-cyan-800 mb-1">🌧️ Chuva Intensa</p>
              <p>Pode atrasar operações de colheita e plantio</p>
            </div>
          )}
          {current_weather.wind_speed > 15 && (
            <div className="bg-white/50 rounded-lg p-4 border border-purple-200">
              <p className="font-semibold text-purple-800 mb-1">💨 Ventos Fortes</p>
              <p>Verificar possibilidade de tombamento da cultura</p>
            </div>
          )}
          {!alerts.length && (
            <div className="bg-white/50 rounded-lg p-4 border border-green-200 col-span-2 text-center">
              <p className="font-semibold text-green-800 mb-1">✅ Condições Favoráveis</p>
              <p>Condições climáticas adequadas para o desenvolvimento da cultura</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}