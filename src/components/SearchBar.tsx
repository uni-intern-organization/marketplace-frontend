import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { vacanciesApi } from '../api';
import { JobCard } from './cards/JobCard';
import type { Vacancy } from '../types';

interface VacancyWithMatch extends Vacancy {
  matchedFields?: string[];
  highlightText?: string;
  relevanceScore?: number;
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

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<VacancyWithMatch[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) {
      toast.error('Введите должность или технологию');
      return;
    }

    setLoading(true);
    try {
      const response = await vacanciesApi.list({
        q: query.trim(),
        limit: 100,
      });
      if (response.data.length > 0) {
        // Фильтруем и сортируем по релевантности на клиенте
        const filtered = response.data
          .map(v => {
            const { score, matchedFields } = getRelevanceScore(v, query);
            return { ...v, relevanceScore: score, matchedFields, highlightText: query };
          })
          .filter(v => v.relevanceScore > 0)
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
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-bar p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-md border border-blue-100">
      <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-3">
        Введите ключевые слова для поиска (например, "Frontend Developer", "Deep Learning", "Python")
      </label>
      <div className="flex gap-2 items-center">
        <input
          id="search"
          type="text"
          placeholder="Например: Frontend Developer, React, Deep Learning..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          className="border border-gray-300 rounded-lg p-3 w-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-1"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-sm font-medium flex items-center gap-2 transition-colors disabled:bg-gray-400 whitespace-nowrap"
        >
          <span>🔍</span> 
          <span className="hidden sm:inline">Найти</span>
        </button>
      </div>

      {loading && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent"></div>
          <p className="text-gray-600 text-sm">Поиск...</p>
        </div>
      )}

      {/* Results header */}
      {results.length > 0 && !loading && (
        <div className="mt-6 mb-4">
          <p className="text-lg font-semibold text-gray-800">
            Найдено: <span className="text-blue-600">{results.length}</span> вакансий
          </p>
        </div>
      )}

      <div className="results mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((result, index) => (
          <JobCard 
            key={index} 
            job={result} 
            highlightText={result.highlightText}
            matchedFields={result.matchedFields}
          />
        ))}
      </div>

      {/* Empty state */}
      {!loading && results.length === 0 && query && (
        <div className="mt-6 text-center py-8">
          <p className="text-gray-500 text-base mb-2">Вакансии не найдены 😞</p>
          <p className="text-gray-400 text-sm">Попробуйте изменить поисковый запрос</p>
        </div>
      )}
    </div>
  );
};