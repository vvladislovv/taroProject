'use client';

import { TarotCard } from '@/types';
import { useState, useEffect } from 'react';

interface TarotReadingProps {
  cards: TarotCard[];
  readingType: string;
  onNewReading: () => void;
}

export default function TarotReading({ cards, readingType, onNewReading }: TarotReadingProps) {
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const getReadingTypeName = (type: string) => {
    const types: { [key: string]: string } = {
      daily: 'Расклад на день',
      love: 'Любовный расклад',
      career: 'Карьерный расклад',
      year: 'Расклад на год'
    };
    return types[type] || type;
  };

  // Оптимизированная сетка для мобилок
  const getGridClass = () => {
    if (cards.length <= 3) return 'grid-cols-2 gap-3';
    if (cards.length <= 6) return 'grid-cols-3 gap-2';
    return 'grid-cols-4 gap-2';
  };

  // Функция для обрезки длинного текста
  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="space-y-4">
      {/* Заголовок с анимацией */}
      <div 
        className="text-center"
        style={{
          opacity: showCards ? 1 : 0,
          transform: showCards ? 'translateY(0)' : 'translateY(-10px)',
          transition: 'all 0.5s ease'
        }}
      >
        <h2 className="text-xl font-semibold text-white mb-1">{getReadingTypeName(readingType)}</h2>
        <p className="text-white/60 text-sm">Выпало карт: {cards.length}</p>
      </div>

      {/* Карты с оптимизированным текстом */}
      <div className={`grid ${getGridClass()} max-h-96 overflow-y-auto`} suppressHydrationWarning>
        {cards.map((card, index) => (
          <button
            key={card.id}
            onClick={() => setSelectedCard(card)}
            className={`
              rounded-xl p-3 border min-h-24 
              flex flex-col items-center justify-center transition-all duration-200
              backdrop-blur-xl
              ${card.reversed 
                ? 'bg-red-500/10 border-red-400/30' 
                : 'bg-white/10 border-white/20'
              }
              ${selectedCard?.id === card.id 
                ? 'bg-white/20 border-white/40 scale-105' 
                : 'hover:bg-white/15 active:scale-95'
              }
            `}
            style={{
              backdropFilter: 'blur(40px) saturate(180%)',
              WebkitBackdropFilter: 'blur(40px) saturate(180%)',
              opacity: showCards ? 1 : 0,
              transform: showCards ? 'translateY(0) rotate(0)' : `translateY(50px) rotate(${index % 2 === 0 ? -10 : 10}deg)`,
              transition: `all 0.6s ease ${index * 0.1}s`
            }}
          >
            <div className="text-2xl mb-1">{card.image}</div>
            {card.reversed && (
              <div className="text-red-300 text-[10px] font-bold mb-1 animate-pulse">↻</div>
            )}
            <h3 className="font-bold text-white text-xs text-center leading-tight mb-1 line-clamp-2">
              {truncateText(card.name, 12)}
            </h3>
            <p className="text-white/60 text-[10px] text-center leading-tight line-clamp-2">
              {truncateText(card.description, 30)}
            </p>
          </button>
        ))}
      </div>

      {/* Детали выбранной карты с оптимизированным текстом */}
      {selectedCard && (
        <div 
          className="rounded-2xl p-4 border border-white/20 backdrop-blur-xl"
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(40px) saturate(180%)',
            WebkitBackdropFilter: 'blur(40px) saturate(180%)',
            opacity: 1,
            transform: 'scale(1)',
            animation: 'slideUp 0.3s ease'
          }}
          suppressHydrationWarning
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="text-3xl">{selectedCard.image}</div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-white text-lg truncate">{selectedCard.name}</h3>
              {selectedCard.reversed && (
                <div className="text-red-400 text-sm font-bold animate-pulse">ПЕРЕВЕРНУТАЯ КАРТА</div>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <div>
              <p className="text-white/80 text-sm leading-relaxed">{selectedCard.description}</p>
            </div>
            <div className="bg-white/5 rounded-lg p-3 border border-white/10">
              <h4 className="font-semibold text-white text-sm mb-1">
                {selectedCard.reversed ? 'Значение (перевернуто):' : 'Значение:'}
              </h4>
              <p className="text-white/80 text-sm leading-relaxed">
                {selectedCard.reversed ? selectedCard.reversedMeaning : selectedCard.meaning}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Общая интерпретация */}
      <div 
        className="rounded-2xl p-4 border border-white/20 backdrop-blur-xl"
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          opacity: showCards ? 1 : 0,
          transition: 'all 0.5s ease 0.3s'
        }}
        suppressHydrationWarning
      >
        <h3 className="font-bold text-white mb-2 text-sm">🔮 Интерпретация расклада</h3>
        <p className="text-white/80 text-sm leading-relaxed">
          {cards.length === 1 ? (
            `Карта "${cards[0].name}" указывает на основную энергию дня. Обратите внимание на её значение.`
          ) : cards.length === 3 ? (
            `Этот расклад показывает развитие ситуации: прошлое (${cards[0].name}), настоящее (${cards[1].name}) и будущее (${cards[2].name}).`
          ) : (
            `Этот расклад из ${cards.length} карт показывает различные аспекты ситуации. Нажмите на карту для подробного описания.`
          )}
        </p>
      </div>

      {/* Кнопки действий с анимацией */}
      <div 
        className="flex space-x-3"
        style={{
          opacity: showCards ? 1 : 0,
          transform: showCards ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.5s ease 0.5s'
        }}
      >
        <button
          onClick={onNewReading}
          className="flex-1 text-white font-semibold py-3 rounded-xl transition-all text-sm backdrop-blur-xl border border-white/20 bg-white/12 hover:bg-white/15 active:scale-95"
          style={{
            backdropFilter: 'blur(40px) saturate(180%)',
            WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          }}
          suppressHydrationWarning
        >
          ✨ Новый расклад
        </button>
        {selectedCard && (
          <button
            onClick={() => setSelectedCard(null)}
            className="flex-1 text-white font-semibold py-3 rounded-xl transition-all border border-white/20 text-sm backdrop-blur-xl bg-white/8 hover:bg-white/12 active:scale-95"
            style={{
              backdropFilter: 'blur(40px) saturate(180%)',
              WebkitBackdropFilter: 'blur(40px) saturate(180%)',
            }}
            suppressHydrationWarning
          >
            Скрыть детали
          </button>
        )}
      </div>
    </div>
  );
}