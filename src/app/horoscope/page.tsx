'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/common/Layout';
import { storage } from '@/utils/storage';

const zodiacSigns = [
  { id: 'aries', name: '♈ Овен', dates: '21 марта - 19 апреля' },
  { id: 'taurus', name: '♉ Телец', dates: '20 апреля - 20 мая' },
  { id: 'gemini', name: '♊ Близнецы', dates: '21 мая - 20 июня' },
  { id: 'cancer', name: '♋ Рак', dates: '21 июня - 22 июля' },
  { id: 'leo', name: '♌ Лев', dates: '23 июля - 22 августа' },
  { id: 'virgo', name: '♍ Дева', dates: '23 августа - 22 сентября' },
  { id: 'libra', name: '♎ Весы', dates: '23 сентября - 22 октября' },
  { id: 'scorpio', name: '♏ Скорпион', dates: '23 октября - 21 ноября' },
  { id: 'sagittarius', name: '♐ Стрелец', dates: '22 ноября - 21 декабря' },
  { id: 'capricorn', name: '♑ Козерог', dates: '22 декабря - 19 января' },
  { id: 'aquarius', name: '♒ Водолей', dates: '20 января - 18 февраля' },
  { id: 'pisces', name: '♓ Рыбы', dates: '19 февраля - 20 марта' },
];

const predictions = {
  love: [
    "Сегодня прекрасный день для романтических встреч",
    "Возможны неожиданные знакомства",
    "Уделите внимание близким людям",
    "Идеальный день для признаний в любви",
    "Проявите заботу о партнере"
  ],
  career: [
    "Успех в рабочих проектах",
    "Благоприятный день для переговоров",
    "Возможность проявить лидерские качества",
    "Новые карьерные перспективы",
    "Хорошее время для обучения"
  ],
  finance: [
    "Неожиданный доход",
    "Благоприятный день для инвестиций",
    "Финансовая стабильность",
    "Возможность накоплений",
    "Удачные покупки"
  ],
  health: [
    "Хорошее самочувствие",
    "Энергия для новых начинаний",
    "Время для занятий спортом",
    "Душевное равновесие",
    "Бодрость и активность"
  ]
};

export default function HoroscopePage() {
  const [selectedSign, setSelectedSign] = useState('');
  const [todayHoroscope, setTodayHoroscope] = useState<any>(null);

  useEffect(() => {
    // Загружаем сохраненный знак пользователя
    const userData = storage.getUserData();
    if (userData.zodiacSign) {
      setSelectedSign(userData.zodiacSign);
      generateHoroscope(userData.zodiacSign);
    }
  }, []);

  const generateHoroscope = (sign: string) => {
    const today = new Date().toLocaleDateString('ru-RU');
    const signData = zodiacSigns.find(s => s.id === sign);
    
    if (!signData) return;

    const horoscope = {
      sign: signData.name,
      date: today,
      prediction: predictions.love[Math.floor(Math.random() * predictions.love.length)],
      mood: "Отличное",
      luckyNumber: Math.floor(Math.random() * 100) + 1,
      love: predictions.love[Math.floor(Math.random() * predictions.love.length)],
      career: predictions.career[Math.floor(Math.random() * predictions.career.length)],
      health: predictions.health[Math.floor(Math.random() * predictions.health.length)],
      finance: predictions.finance[Math.floor(Math.random() * predictions.finance.length)]
    };

    setTodayHoroscope(horoscope);
    
    // Сохраняем в историю
    storage.addHoroscope({
      sign: signData.name,
      date: today,
      prediction: horoscope.prediction,
      mood: horoscope.mood,
      luckyNumber: horoscope.luckyNumber,
      love: horoscope.love,
      career: horoscope.career,
      health: horoscope.health,
      finance: horoscope.finance
    });
  };

  const handleSignSelect = (sign: string) => {
    setSelectedSign(sign);
    generateHoroscope(sign);
    
    // Сохраняем выбор пользователя
    const userData = storage.getUserData();
    userData.zodiacSign = sign;
    storage.saveUserData(userData);
  };

  return (
    <Layout>
      {/* Header */}
      <div className="pt-6 pb-4 px-6">
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Гороскоп</h1>
            <p className="text-purple-200 text-sm">Персональный прогноз</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Выбор знака зодиака */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-4 text-center">Выберите ваш знак зодиака</h2>
          
          <div className="grid grid-cols-3 gap-3">
            {zodiacSigns.map((sign) => (
              <button
                key={sign.id}
                onClick={() => handleSignSelect(sign.id)}
                className={`p-3 rounded-2xl border-2 transition-all text-center ${
                  selectedSign === sign.id
                    ? 'bg-purple-600 border-purple-400'
                    : 'bg-gray-800 border-gray-600 hover:border-purple-500'
                }`}
              >
                <div className="text-2xl mb-1">{sign.name.split(' ')[0]}</div>
                <div className="text-white text-xs font-medium">{sign.name.split(' ')[1]}</div>
                <div className="text-gray-400 text-[10px] mt-1">{sign.dates}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Гороскоп на сегодня */}
        {todayHoroscope && (
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Гороскоп на сегодня</h2>
              <p className="text-purple-200">{todayHoroscope.date}</p>
              <div className="text-4xl mt-2">{todayHoroscope.sign}</div>
            </div>

            {/* Основной прогноз */}
            <div className="bg-purple-500/20 rounded-2xl p-4 mb-4">
              <h3 className="font-bold text-white mb-2 text-lg">✨ Основной прогноз</h3>
              <p className="text-gray-200 text-sm">{todayHoroscope.prediction}</p>
            </div>

            {/* Детали */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-pink-500/20 rounded-xl p-3">
                <p className="text-gray-200 text-xs">❤️ Любовь</p>
                <p className="text-white text-sm font-medium">{todayHoroscope.love}</p>
              </div>
              <div className="bg-blue-500/20 rounded-xl p-3">
                <p className="text-gray-200 text-xs">💼 Карьера</p>
                <p className="text-white text-sm font-medium">{todayHoroscope.career}</p>
              </div>
              <div className="bg-green-500/20 rounded-xl p-3">
                <p className="text-gray-200 text-xs">💰 Финансы</p>
                <p className="text-white text-sm font-medium">{todayHoroscope.finance}</p>
              </div>
              <div className="bg-yellow-500/20 rounded-xl p-3">
                <p className="text-gray-200 text-xs">🌿 Здоровье</p>
                <p className="text-white text-sm font-medium">{todayHoroscope.health}</p>
              </div>
            </div>

            {/* Дополнительная информация */}
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/20">
              <div className="text-center">
                <p className="text-gray-300 text-xs">Настроение</p>
                <p className="text-white font-bold">{todayHoroscope.mood}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-300 text-xs">Счастливое число</p>
                <p className="text-white font-bold text-xl">{todayHoroscope.luckyNumber}</p>
              </div>
            </div>
          </div>
        )}

        {!selectedSign && (
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center">
            <div className="text-6xl mb-4">⭐</div>
            <h2 className="text-2xl font-bold text-white mb-4">Выберите знак зодиака</h2>
            <p className="text-gray-300 text-lg">Чтобы получить персональный гороскоп</p>
          </div>
        )}
      </div>
    </Layout>
  );
}