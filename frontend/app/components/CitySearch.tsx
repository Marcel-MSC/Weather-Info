'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface CitySearchProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export default function CitySearch({ onSearch, loading }: CitySearchProps) {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) {
      toast.error('Por favor, digite o nome da cidade.');
      return;
    }
    onSearch(city.trim());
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
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
              Cidade
            </label>
            <input
              id="city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ex: Ribeirão Preto"
              className="block w-full px-4 py-3 text-lg border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 shadow-lg transition-all duration-200 bg-white/80 backdrop-blur-sm"
              disabled={loading}
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={loading || !city.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-8 rounded-xl font-semibold focus:ring-4 focus:ring-blue-500/20 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Buscando...
            </>
          ) : (
            <>
              <Search className="h-5 w-5" />
              Buscar
            </>
          )}
        </button>
      </form>
    </div>
  );
}
