'use client';

import { useEffect, useState } from 'react';
import Layout from '@/components/common/Layout';
import { storage } from '@/utils/storage';
import { TarotReading, Horoscope } from '@/types';
import { Trash2, Calendar, SquareStack, Star, Eye, X } from 'lucide-react';

export default function HistoryPage() {
  const [readings, setReadings] = useState<TarotReading[]>([]);
  const [horoscopes, setHoroscopes] = useState<Horoscope[]>([]);
  const [selectedReading, setSelectedReading] = useState<TarotReading | null>(null);
  const [activeTab, setActiveTab] = useState<'readings' | 'horoscopes'>('readings');

  useEffect(() => {
    // Загружаем историю из localStorage
    setReadings(storage.getReadings());
    setHoroscopes(storage.getHoroscopes());
  }, []);

  const clearHistory = () => {
    storage.clearHistory(activeTab);
    if (activeTab === 'readings') {
      setReadings([]);
    } else {
      setHoroscopes([]);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getReadingTypeName = (type: string) => {
    const types: { [key: string]: string } = {
      daily: 'На день',
      love: 'На любовь',
      career: 'На карьеру',
      year: 'На год'
    };
    return types[type] || type;
  };

  return (
    <Layout>
      {/* Header */}
      <div className="pt-6 pb-4 px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">История</h1>
            <p className="text-purple-200 text-sm">Ваши прошлые расклады и гороскопы</p>
          </div>
          {(activeTab === 'readings' ? readings.length : horoscopes.length) > 0 && (
            <button
              onClick={clearHistory}
              className="bg-red-500/20 text-red-400 p-2 rounded-xl hover:bg-red-500/30 transition-colors"
              title="Очистить историю"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 mb-4">
        <div className="bg-gray-800/50 rounded-2xl p-1 inline-flex">
          <button
            onClick={() => setActiveTab('readings')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'readings' 
                ? 'bg-purple-600 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <SquareStack className="w-4 h-4 inline mr-2" />
            Расклады
          </button>
          <button
            onClick={() => setActiveTab('horoscopes')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'horoscopes' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Star className="w-4 h-4 inline mr-2" />
            Гороскопы
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {activeTab === 'readings' ? (
          readings.length > 0 ? (
            readings.map((reading) => (
              <div key={reading.id} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center space-x-2">
                    <SquareStack className="w-4 h-4 text-purple-400" />
                    <h3 className="font-bold text-white text-lg">{getReadingTypeName(reading.type)}</h3>
                  </div>
                  <div className="flex items-center space-x-1 text-purple-300 text-sm">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(reading.date)}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-gray-300 text-sm">Карты:</span>
                  <div className="flex space-x-1">
                    {reading.cards.slice(0, 3).map((card, index) => (
                      <span key={index} className="text-lg">{card.image}</span>
                    ))}
                    {reading.cards.length > 3 && (
                      <span className="text-gray-400 text-sm">+{reading.cards.length - 3}</span>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedReading(reading)}
                  className="w-full bg-purple-600/50 text-white py-2 rounded-xl text-sm hover:bg-purple-600/70 transition-colors flex items-center justify-center space-x-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>Посмотреть расклад</span>
                </button>
              </div>
            ))
          ) : (
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center">
              <div className="text-6xl mb-4">📚</div>
              <h2 className="text-2xl font-bold text-white mb-4">История раскладов пуста</h2>
              <p className="text-gray-300 text-lg">Сделайте первый расклад на главной странице</p>
            </div>
          )
        ) : (
          horoscopes.length > 0 ? (
            horoscopes.map((horoscope) => (
              <div key={horoscope.id} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-blue-400" />
                    <h3 className="font-bold text-white text-lg">{horoscope.sign}</h3>
                  </div>
                  <div className="flex items-center space-x-1 text-blue-300 text-sm">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(horoscope.date)}</span>
                  </div>
                </div>
                
                <div className="mb-3">
                  <p className="text-gray-200 text-sm">{horoscope.prediction}</p>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Настроение: {horoscope.mood}</span>
                  <span className="text-yellow-400">Число: {horoscope.luckyNumber}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center">
              <div className="text-6xl mb-4">⭐</div>
              <h2 className="text-2xl font-bold text-white mb-4">История гороскопов пуста</h2>
              <p className="text-gray-300 text-lg">Получите первый гороскоп в соответствующем разделе</p>
            </div>
          )
        )}
      </div>

      {/* Modal для просмотра расклада */}
      {selectedReading && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-3xl p-6 border border-white/20 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">{getReadingTypeName(selectedReading.type)}</h3>
              <button 
                onClick={() => setSelectedReading(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="text-gray-300 text-sm mb-4">
              {formatDate(selectedReading.date)}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {selectedReading.cards.map((card, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-purple-800 to-purple-600 rounded-xl p-3 border-2 ${
                    card.reversed ? 'border-red-400' : 'border-purple-400'
                  } text-center`}
                >
                  <div className="text-2xl mb-2">{card.image}</div>
                  {card.reversed && (
                    <div className="text-red-300 text-xs font-bold mb-1">ПЕРЕВЕРНУТА</div>
                  )}
                  <h4 className="font-bold text-white text-sm mb-1">{card.name}</h4>
                  <p className="text-purple-100 text-xs">{card.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-white/10 rounded-xl p-4">
              <h4 className="font-bold text-white mb-2 text-sm">Интерпретация:</h4>
              <p className="text-gray-200 text-sm">{selectedReading.interpretation}</p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}