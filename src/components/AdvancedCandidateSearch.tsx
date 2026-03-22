import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { searchApi } from '../api';
import { CandidateCard } from './cards/CandidateCard';
import type { SearchStudentResult } from '../api/search';
import { useLocale } from '../contexts/LocaleContext';
import { CITIES_KZ } from '../utils/constants';

interface AdvancedCandidateSearchProps {
  onCandidateClick?: (candidate: SearchStudentResult) => void;
}

export const AdvancedCandidateSearch: React.FC<AdvancedCandidateSearchProps> = ({ onCandidateClick }) => {
  const { t } = useLocale();
  
  const [skills, setSkills] = useState('');
  const [city, setCity] = useState('');
  const [experience, setExperience] = useState('');
  const [education, setEducation] = useState('');
  
  const [candidates, setCandidates] = useState<SearchStudentResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = async () => {
    if (!skills.trim() && !city && !experience && !education.trim()) {
      toast.error('Введите хотя бы один критерий поиска');
      return;
    }

    setLoading(true);
    setSearched(true);
    
    try {
      const params: any = {};
      
      if (skills.trim()) params.skills = skills.trim();
      if (city) params.location = city;
      if (experience !== '') {
        const n = parseInt(experience, 10);
        if (!Number.isNaN(n) && n >= 0) params.experience_min = n;
      }
      if (education.trim()) params.education = education.trim();

      const res = await searchApi.students(params);
      const data = res?.data;
      setCandidates(Array.isArray(data) ? data : []);
      
      if (!Array.isArray(data) || data.length === 0) {
        toast('Студенты не найдены', { duration: 5000 });
      }
    } catch (error) {
      toast.error('Ошибка при поиске');
      setCandidates([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSkills('');
    setCity('');
    setExperience('');
    setEducation('');
    setCandidates([]);
    setSearched(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full bg-gradient-to-r from-slate-50 to-blue-50 p-6 rounded-xl shadow-md border border-slate-200">
      {/* Main search field */}
      <div className="mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Ищите по технологиям или навыкам..."
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 text-sm md:text-base"
          />
          {skills && (
            <button
              onClick={() => setSkills('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <span>✕</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter toggle */}
      <div className="space-y-3">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          {showFilters ? '▼ Скрыть фильтры' : '▶ Расширенный поиск'}
        </button>

        {/* Filters section */}
        {showFilters && (
          <div className="p-4 bg-white rounded-lg border border-gray-200 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* City filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('common.city')}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="">Все города</option>
                  {CITIES_KZ.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Experience filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('candidates.experience')} (лет)
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="">Любой опыт</option>
                  <option value="0">Нет опыта</option>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
                    <option key={n} value={String(n)}>{n}+ лет</option>
                  ))}
                </select>
              </div>

              {/* Education filter */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('common.education')}
                </label>
                <input
                  type="text"
                  placeholder="Например: ВСУ, Строительство, Медицина..."
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>

            {/* Search button in filters */}
            <div className="flex gap-2 pt-2 border-t">
              <button
                onClick={handleSearch}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors disabled:bg-gray-400"
              >
                <span>🔍</span>
                Найти
              </button>
              <button
                onClick={handleClear}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Сбросить
              </button>
            </div>
          </div>
        )}

        {/* Quick search button when filters are hidden */}
        {!showFilters && (
          <button
            onClick={handleSearch}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors disabled:bg-gray-400"
          >
            <span>🔍</span>
            Найти студентов
          </button>
        )}
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent"></div>
          <p className="text-gray-600 text-sm">Поиск...</p>
        </div>
      )}

      {/* Results header */}
      {candidates.length > 0 && !loading && (
        <div className="mt-6 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">
            Найдено: <span className="text-blue-600">{candidates.length}</span> студентов
          </h3>
          <button
            onClick={handleClear}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Сбросить
          </button>
        </div>
      )}

      {/* Results grid */}
      {candidates.length > 0 && !loading && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {candidates.map((candidate) => (
            <div
              key={candidate.id}
              onClick={() => onCandidateClick?.(candidate)}
              className="cursor-pointer"
            >
              <CandidateCard candidate={candidate} />
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && searched && candidates.length === 0 && (
        <div className="mt-6 text-center py-8">
          <p className="text-gray-500 text-base mb-2">Студенты не найдены 😞</p>
          <p className="text-gray-400 text-sm">Попробуйте изменить критерии поиска</p>
        </div>
      )}
    </div>
  );
};
