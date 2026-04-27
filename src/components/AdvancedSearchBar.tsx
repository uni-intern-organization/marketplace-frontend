import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { vacanciesApi } from '../api';
import { JobCard } from './cards/JobCard';
import type { Vacancy } from '../types';

interface VacancyWithMatch extends Vacancy {
  matchedFields?: string[];
  highlightText?: string;
}

// Функция для частичного поиска (case-insensitive)
const matchesQuery = (text: string | undefined, query: string): boolean => {
  if (!text || !query) return false;
  return text.toLowerCase().includes(query.toLowerCase());
};

// Функция для подсчёта релевантности
const getRelevanceScore = (vacancy: Vacancy, query: string): { score: number; matchedFields: string[] } => {
  const queryLower = query.toLowerCase();
  const matchedFields: string[] = [];
  let score = 0;

  // Поиск в названии должности (максимальный приоритет)
  if (matchesQuery(vacancy.title, query)) {
    matchedFields.push('должность');
    score += 100;
    if (vacancy.title.toLowerCase().startsWith(queryLower)) score += 50;
  }

  // Поиск в описании
  if (matchesQuery(vacancy.description, query)) {
    matchedFields.push('описание');
    score += 20;
  }

  // Поиск в требуемых навыках
  if (matchesQuery(vacancy.required_skills, query)) {
    matchedFields.push('навыки');
    score += 80;
  }

  // Поиск в локации
  if (matchesQuery(vacancy.location, query)) {
    matchedFields.push('город');
    score += 30;
  }

  return { score, matchedFields };
};

export const AdvancedSearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [results, setResults] = useState<VacancyWithMatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = async () => {
    if (!query.trim() && !location && !type) {
      toast.error('Введите критерии поиска');
      return;
    }

    setLoading(true);
    try {
      const response = await vacanciesApi.list({
        q: query.trim(),
        location: location || undefined,
        employment_type: (type as any) || undefined,
        limit: 100,
      });
      
      if (response.data.length > 0) {
        // Добавляем информацию о релевантности
        const vacanciesWithMatch = response.data.map(vacancy => ({
          ...vacancy,
          matchedFields: [],
          highlightText: query,
        }));
        
        // Фильтруем и сортируем по релевантности на клиенте
        const filtered = vacanciesWithMatch
          .map(v => {
            const { score, matchedFields } = getRelevanceScore(v, query);
            return { ...v, relevanceScore: score, matchedFields };
          })
          .filter(v => v.relevanceScore > 0 || 
                       !location || matchesQuery(v.location, location) ||
                       !type || v.employment_type === type)
          .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));
        
        setResults(filtered);
        
        if (filtered.length === 0) {
          toast('Вакансии по вашему запросу не найдены', { duration: 5000 });
        }
      } else {
        setResults([]);
        toast('Вакансии не найдены', { duration: 5000 });
      }
    } catch (error) {
      toast.error('Ошибка при поиске');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setLocation('');
    setType('');
    setResults([]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl shadow-md border border-blue-100">
      {/* Main search bar */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Должность, технология или компания..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 text-sm md:text-base"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg"
            >
              ✕
            </button>
          )}
        </div>
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-sm font-medium flex items-center gap-2 transition-colors disabled:bg-gray-400"
        >
          <span>🔍</span>
          <span className="hidden sm:inline">Найти</span>
        </button>
      </div>

      {/* Filter toggle and filters */}
      <div className="space-y-3">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          {showFilters ? '▼ Скрыть фильтры' : '▶ Дополнительные фильтры'}
        </button>

        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-white rounded-lg border border-gray-200">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Город
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="">Все города</option>
                <option value="Алматы">Алматы</option>
                <option value="Астана">Астана</option>
                <option value="Шымкент">Шымкент</option>
                <option value="Караганда">Караганда</option>
                <option value="Актобе">Актобе</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Формат работы
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="">Любой формат</option>
                <option value="remote">Удалённо</option>
                <option value="hybrid">Гибрид</option>
                <option value="onsite">В офисе</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results header */}
      {results.length > 0 && (
        <div className="mt-6 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">
            Найдено: <span className="text-blue-600">{results.length}</span> вакансий
          </h3>
          <button
            onClick={handleClear}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Сбросить
          </button>
        </div>
      )}

      {/* Loading indicator */}
      {loading && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent"></div>
          <p className="text-gray-600 text-sm">Поиск...</p>
        </div>
      )}

      {/* Results grid */}
      {results.length > 0 && !loading && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((result, index) => (
            <JobCard key={index} job={result} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && results.length === 0 && (query || location || type) && (
        <div className="mt-6 text-center py-8">
          <p className="text-gray-500 text-base mb-2">Вакансии не найдены 😞</p>
          <p className="text-gray-400 text-sm">Попробуйте изменить критерии поиска</p>
        </div>
      )}
    </div>
  );
};
