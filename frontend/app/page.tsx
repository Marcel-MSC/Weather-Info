'use client';

import { useState } from 'react';
import CitySearch from './components/CitySearch';
import WeatherCard from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { WeatherResponse } from './types/weather';

type AppState = 'idle' | 'loading' | 'success' | 'error';

export default function Home() {
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [state, setState] = useState<AppState>('idle');
  const [error, setError] = useState<string>('');

  const fetchWeather = async (city: string, state?: string) => {
    setState('loading');
    setError('');

    try {
      const response = await fetch('http://localhost:8000/weather', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ city, state }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Erro ao buscar dados do clima');
      }

      const data: WeatherResponse = await response.json();
      setWeatherData(data);
      setState('success');
    } catch (err) {
      setState('error');
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    }
  };

  const handleRetry = () => {
    if (weatherData) {
      fetchWeather(weatherData.city);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-green-200/50">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-green-800 mb-2">
              🌱 Cana Weather
            </h1>
            <p className="text-lg text-gray-600">
              Monitoramento climático para produtores de cana-de-açúcar
            </p>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Search Section */}
          <div className="mb-12">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-green-200/50">
              <CitySearch onSearch={fetchWeather} loading={state === 'loading'} />
            </div>
          </div>

          {/* Content Section */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-green-200/50">
            {state === 'loading' && <LoadingSpinner />}
            
            {state === 'error' && (
              <ErrorMessage 
                message={error} 
                onRetry={handleRetry}
              />
            )}
            
            {state === 'success' && weatherData && (
              <WeatherCard data={weatherData} />
            )}
            
            {state === 'idle' && (
              <div className="text-center py-12">
                <div className="max-w-2xl mx-auto">
                  <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-3xl">🌾</span>
                  </div>
                  <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Bem-vindo ao Cana Weather
                  </h2>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    Digite o nome de uma cidade para obter informações climáticas 
                    específicas para o cultivo de cana-de-açúcar. Receba alertas 
                    personalizados e recomendações para proteger sua lavoura.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                    <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                      <div className="font-semibold text-green-800 mb-3 text-lg">🌡️ Temperatura</div>
                      <p className="text-green-700">Monitoramento de estresse térmico na cultura</p>
                    </div>
                    <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                      <div className="font-semibold text-blue-800 mb-3 text-lg">💧 Umidade</div>
                      <p className="text-blue-700">Controle de irrigação e prevenção de doenças</p>
                    </div>
                    <div className="p-6 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl border border-amber-200">
                      <div className="font-semibold text-amber-800 mb-3 text-lg">⚠️ Alertas</div>
                      <p className="text-amber-700">Avisos inteligentes para proteção da cultura</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-green-200/50 mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-gray-600">
            <p>Desenvolvido para produtores de cana-de-açúcar 🌱</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
