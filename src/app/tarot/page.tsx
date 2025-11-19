'use client';

import { useState } from 'react';
import { TarotCard } from '@/types';
import { storage } from '@/utils/storage';
import CardSelection from '@/components/tarot/CardSelection';
import TarotReading from '@/components/tarot/TarotReading';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TarotPage() {
  const [currentReading, setCurrentReading] = useState<TarotCard[] | null>(null);
  const [readingType, setReadingType] = useState<'daily' | 'love' | 'career' | 'year'>('daily');

  const handleReadingComplete = (cards: TarotCard[], type: 'daily' | 'love' | 'career' | 'year') => {
    setCurrentReading(cards);
    setReadingType(type);
    
    // Генерируем интерпретацию на основе карт
    const interpretation = generateInterpretation(cards, type);
    
    // Сохраняем в историю
    const reading = {
      id: Date.now().toString(),
      type: type,
      cards,
      date: new Date().toISOString(),
      interpretation: interpretation
    };
    
    storage.addReading(reading);
  };

  // Функция генерации интерпретации на основе карт
  const generateInterpretation = (cards: TarotCard[], type: 'daily' | 'love' | 'career' | 'year'): string => {
    const typeNames = {
      daily: 'на день',
      love: 'на любовь',
      career: 'на карьеру',
      year: 'на год'
    };

    if (cards.length === 1) {
      const card = cards[0];
      const meaning = card.reversed ? card.reversedMeaning : card.meaning;
      return `Карта "${card.name}" ${typeNames[type]}: ${meaning}. ${card.description}`;
    }

    if (cards.length === 3) {
      const positions = type === 'love' 
        ? ['Прошлое', 'Настоящее', 'Будущее']
        : ['Ситуация', 'Действие', 'Результат'];
      
      const interpretations = cards.map((card, index) => {
        const meaning = card.reversed ? card.reversedMeaning : card.meaning;
        return `${positions[index]}: ${card.name} - ${meaning}`;
      });

      return `Расклад ${typeNames[type]}: ${interpretations.join('. ')}. Общая энергия расклада указывает на развитие ситуации через эти три аспекта.`;
    }

    // Для расклада на год (12 карт)
    if (cards.length === 12) {
      const reversedCount = cards.filter(c => c.reversed).length;
      const majorCards = cards.slice(0, 3).map(c => c.name).join(', ');
      
      return `Расклад ${typeNames[type]}: 12 карт представляют 12 месяцев года. Начало года (${majorCards}) задает основную энергию. ${reversedCount > 0 ? `Обратите внимание на ${reversedCount} перевернутых карт - они указывают на области, требующие особого внимания.` : 'Все карты в прямом положении - благоприятный знак для года.'}`;
    }

    // Общая интерпретация для других случаев
    const cardNames = cards.map(c => c.name).join(', ');
    const reversedCount = cards.filter(c => c.reversed).length;
    return `Расклад ${typeNames[type]}: ${cardNames}. ${reversedCount > 0 ? `Среди карт ${reversedCount} перевернутых, что указывает на области, требующие внимания.` : 'Все карты в прямом положении.'}`;
  };

  const handleNewReading = () => {
    setCurrentReading(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900/50 to-slate-900">
      {/* Header */}
      <div 
        className="pt-6 pb-4 px-6 border-b border-white/10 backdrop-blur-xl"
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        }}
        suppressHydrationWarning
      >
        <div className="flex items-center space-x-4" suppressHydrationWarning>
          <Link 
            href="/" 
            className="p-2 rounded-xl hover:bg-white/10 transition-colors active:scale-95"
            suppressHydrationWarning
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </Link>
          <div suppressHydrationWarning>
            <h1 className="text-2xl font-semibold text-white">Карты Таро</h1>
            <p className="text-white/60 text-sm">Расклады на любую ситуацию</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {!currentReading ? (
          <CardSelection 
            onReadingComplete={handleReadingComplete}
          />
        ) : (
          <TarotReading 
            cards={currentReading}
            readingType={readingType}
            onNewReading={handleNewReading}
          />
        )}
      </div>

      {/* Bottom Navigation Spacer */}
      <div className="pb-20"></div>
    </div>
  );
}