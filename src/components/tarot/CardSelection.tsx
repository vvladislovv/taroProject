'use client';

import { useState } from 'react';
import { tarotCards } from '@/data/tarotCards';
import { TarotCard } from '@/types';
import { useVibration } from '@/hooks/useVibration';

interface CardSelectionProps {
  onReadingComplete: (cards: TarotCard[], type: 'daily' | 'love' | 'career' | 'year') => void;
}

export default function CardSelection({ onReadingComplete }: CardSelectionProps) {
  const [selectedType, setSelectedType] = useState<'daily' | 'love' | 'career' | 'year'>('daily');
  const [isGenerating, setIsGenerating] = useState(false);
  const { vibrate } = useVibration();

  const readingTypes = [
    { id: 'daily', name: 'На день', cards: 1, description: 'Карта дня', emoji: '🌅' },
    { id: 'love', name: 'На любовь', cards: 3, description: 'Прошлое, настоящее, будущее', emoji: '❤️' },
    { id: 'career', name: 'На карьеру', cards: 3, description: 'Ситуация, действие, результат', emoji: '💼' },
    { id: 'year', name: 'На год', cards: 12, description: '12 месяцев года', emoji: '📅' },
  ];

  const generateReading = async () => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    vibrate([50, 30, 50]);

    const selectedReading = readingTypes.find(r => r.id === selectedType);
    if (!selectedReading) return;

    await new Promise(resolve => setTimeout(resolve, 800));

    const shuffled = [...tarotCards].sort(() => 0.5 - Math.random());
    const selectedCards = shuffled.slice(0, selectedReading.cards).map(card => ({
      ...card,
      reversed: Math.random() > 0.7
    }));

    vibrate(100);
    onReadingComplete(selectedCards, selectedType);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6" suppressHydrationWarning>
      {/* Выбор типа расклада */}
      <div suppressHydrationWarning>
        <h2 className="text-xl font-semibold text-white mb-4">Выберите расклад</h2>
        <div className="grid grid-cols-2 gap-3">
          {readingTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => {
                setSelectedType(type.id as any);
                vibrate(30);
              }}
              className={`
                p-4 rounded-2xl border transition-all duration-200
                backdrop-blur-xl
                ${selectedType === type.id
                  ? 'bg-white/15 border-white/30'
                  : 'bg-white/8 border-white/10 hover:bg-white/12'
                }
                ${isGenerating ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
              `}
              style={{
                backdropFilter: 'blur(40px) saturate(180%)',
                WebkitBackdropFilter: 'blur(40px) saturate(180%)',
              }}
              disabled={isGenerating}
              suppressHydrationWarning
            >
              <div className="text-left">
                <div className="text-2xl mb-2">{type.emoji}</div>
                <div className={`font-semibold mb-1 transition-colors ${
                  selectedType === type.id ? 'text-white' : 'text-white/80'
                }`}>
                  {type.name}
                </div>
                <div className="text-xs text-white/60 mb-1">{type.description}</div>
                <div className="text-xs text-white/50">{type.cards} карт</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Кнопка генерации */}
      <button
        onClick={generateReading}
        disabled={isGenerating}
        className={`
          w-full text-white font-semibold py-4 rounded-2xl 
          transition-all duration-200 text-base
          backdrop-blur-xl border border-white/20
          ${isGenerating 
            ? 'opacity-50 cursor-not-allowed bg-white/10' 
            : 'bg-white/12 hover:bg-white/15 active:scale-95'
          }
        `}
        style={{
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        }}
        suppressHydrationWarning
      >
        {isGenerating ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white/60 border-t-transparent rounded-full animate-spin"></div>
            <span>Генерируем расклад...</span>
          </div>
        ) : (
          <span>🎴 Получить расклад</span>
        )}
      </button>

      {/* Подсказка */}
      <div className="text-center" suppressHydrationWarning>
        <p className="text-white/50 text-sm">
          Нажмите на карту после расклада для подробного описания
        </p>
      </div>
    </div>
  );
}
