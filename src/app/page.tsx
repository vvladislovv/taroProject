'use client';

import { SquareStack, Star, Zap, Infinity, User, Shield, Clock } from 'lucide-react';
import Link from 'next/link';
import Layout from '@/components/common/Layout';
import ClientOnly from '@/components/common/ClientOnly';
import { storage } from '@/utils/storage';
import { useEffect, useState } from 'react';
import { TarotReading } from '@/types';

export default function Home() {
  const [lastReading, setLastReading] = useState<TarotReading | null>(null);

  useEffect(() => {
    // Используем useEffect для клиент-side только операций
    const readings = storage.getReadings();
    if (readings.length > 0) {
      setLastReading(readings[0]);
    }
  }, []);

  const getReadingTypeName = (type: string) => {
    const types: { [key: string]: string } = {
      daily: 'на день',
      love: 'на любовь',
      career: 'на карьеру',
      year: 'на год'
    };
    return types[type] || type;
  };

  return (
    <Layout>
      <ClientOnly>
        {/* Safe area with optimized padding */}
        <div className="pt-12 pb-8 px-6">
        <h1 className="text-3xl font-bold text-center mb-3 text-white">Astromemo</h1>
        <p className="text-purple-200 text-center text-base font-medium">Astrology mobile app</p>
      </div>

      {/* Last Reading Quick Access */}
      {lastReading && (
        <div className="px-6 mb-6" suppressHydrationWarning>
          <Link href="/history">
            <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur-md rounded-2xl p-4 border border-purple-400/30 shadow-lg hover:shadow-purple-500/20 transition-all duration-300" suppressHydrationWarning>
              <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3" suppressHydrationWarning>
                <Clock className="w-5 h-5 text-purple-300" />
                <div suppressHydrationWarning>
                    <h3 className="font-bold text-white text-sm">Последний расклад</h3>
                    <p className="text-purple-200 text-xs">
                      {getReadingTypeName(lastReading.type)} • {lastReading.cards.length} карт
                    </p>
                  </div>
                </div>
                <div className="flex space-x-1" suppressHydrationWarning>
                  {lastReading.cards.slice(0, 2).map((card, index) => (
                    <span key={index} className="text-xl">{card.image}</span>
                  ))}
                  {lastReading.cards.length > 2 && (
                    <span className="text-purple-300 text-sm">+{lastReading.cards.length - 2}</span>
                  )}
                </div>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Main Cards Grid */}
      <div className="px-6 space-y-5 mb-8" suppressHydrationWarning>
        {/* Tarot Card */}
        <Link href="/tarot" className="block active:scale-95 transition-transform">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl" suppressHydrationWarning>
            <div className="flex items-center justify-between" suppressHydrationWarning>
              <div className="flex items-center space-x-4" suppressHydrationWarning>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg" suppressHydrationWarning>
                  <SquareStack className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0" suppressHydrationWarning>
                  <h2 className="font-bold text-xl mb-2 text-white">Карты Таро</h2>
                  <p className="text-purple-100 text-base font-medium">Расклады на любую ситуацию</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0 ml-4" suppressHydrationWarning>
                <div className="text-2xl font-black text-white" suppressHydrationWarning>22</div>
                <div className="text-purple-100 text-sm font-medium" suppressHydrationWarning>карты в колоде</div>
              </div>
            </div>
          </div>
        </Link>

        {/* Horoscope Card */}
        <Link href="/horoscope" className="block active:scale-95 transition-transform">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl" suppressHydrationWarning>
            <div className="flex items-center justify-between" suppressHydrationWarning>
              <div className="flex items-center space-x-4" suppressHydrationWarning>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg" suppressHydrationWarning>
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0" suppressHydrationWarning>
                  <h2 className="font-bold text-xl mb-2 text-white">Гороскоп</h2>
                  <p className="text-blue-100 text-base font-medium">Персональный прогноз</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0 ml-4" suppressHydrationWarning>
                <div className="text-2xl font-black text-white" suppressHydrationWarning>12</div>
                <div className="text-blue-100 text-sm font-medium" suppressHydrationWarning>знаков зодиака</div>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Features Grid */}
      <div className="px-6 grid grid-cols-2 gap-4 mb-8" suppressHydrationWarning>
        {[
          { icon: Zap, bgColor: 'bg-yellow-500/20', iconColor: 'text-yellow-400', title: 'Мгновенно', desc: 'Получите результат сразу' },
          { icon: Infinity, bgColor: 'bg-green-500/20', iconColor: 'text-green-400', title: 'Безлимитно', desc: 'Неограниченное использование' },
          { icon: User, bgColor: 'bg-purple-500/20', iconColor: 'text-purple-400', title: 'Анонимно', desc: 'Ваши данные в безопасности' },
          { icon: Shield, bgColor: 'bg-blue-500/20', iconColor: 'text-blue-400', title: 'AI Анализ', desc: 'Умная расшифровка карт' }
        ].map((item, index) => (
          <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 shadow-lg" suppressHydrationWarning>
            <div className="flex items-center space-x-3 mb-3" suppressHydrationWarning>
              <div className={`w-10 h-10 ${item.bgColor} rounded-xl flex items-center justify-center`} suppressHydrationWarning>
                <item.icon className={`w-5 h-5 ${item.iconColor}`} />
              </div>
            </div>
            <h3 className="font-bold text-white mb-2 text-base" suppressHydrationWarning>{item.title}</h3>
            <p className="text-gray-200 text-sm leading-tight font-medium" suppressHydrationWarning>{item.desc}</p>
          </div>
        ))}
      </div>
      </ClientOnly>
    </Layout>
  );
}