'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

interface CitySearchProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export default function CitySearch({ onSearch, loading }: CitySearchProps) {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Consultar Condições Climáticas
        </h2>
        <p className="text-gray-600">
          Digite o nome da cidade para ver as condições ideais para sua lavoura
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Exemplo: Ribeirão Preto, São Paulo"
            className="block w-full pl-12 pr-32 py-4 text-lg border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 shadow-lg transition-all duration-200 bg-white/80 backdrop-blur-sm"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-xl font-semibold focus:ring-4 focus:ring-blue-500/20 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Buscando...
              </div>
            ) : (
              'Buscar'
            )}
          </button>
        </div>
        
        {/* Dica */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-500">
            💡 Dica: inclua o estado para resultados mais precisos
          </p>
        </div>
      </form>
    </div>
  );
}