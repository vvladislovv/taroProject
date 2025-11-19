'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/common/Layout';
import { storage } from '@/utils/storage';
import { Trash2, User, Shield, Heart } from 'lucide-react';

export default function SettingsPage() {
  const [userData, setUserData] = useState(storage.getUserData());
  const [birthDate, setBirthDate] = useState('');
  const [zodiacSign, setZodiacSign] = useState('');

  useEffect(() => {
    const data = storage.getUserData();
    setUserData(data);
    setBirthDate(data.birthDate);
    setZodiacSign(data.zodiacSign);
  }, []);

  const saveSettings = () => {
    storage.updateUserInfo(birthDate, zodiacSign);
    alert('Настройки сохранены!');
  };

  const clearAllData = () => {
    if (confirm('Вы уверены что хотите удалить все данные? Это действие нельзя отменить.')) {
      storage.clearHistory('all');
      storage.updateUserInfo('', '');
      setUserData(storage.getUserData());
      alert('Все данные удалены!');
    }
  };

  const getZodiacSignFromDate = (date: string) => {
    if (!date) return '';
    
    const birthDate = new Date(date);
    const month = birthDate.getMonth() + 1;
    const day = birthDate.getDate();

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'pisces';
    
    return '';
  };

  const handleBirthDateChange = (date: string) => {
    setBirthDate(date);
    const sign = getZodiacSignFromDate(date);
    if (sign) {
      setZodiacSign(sign);
    }
  };

  const zodiacSigns = [
    { id: 'aries', name: '♈ Овен' },
    { id: 'taurus', name: '♉ Телец' },
    { id: 'gemini', name: '♊ Близнецы' },
    { id: 'cancer', name: '♋ Рак' },
    { id: 'leo', name: '♌ Лев' },
    { id: 'virgo', name: '♍ Дева' },
    { id: 'libra', name: '♎ Весы' },
    { id: 'scorpio', name: '♏ Скорпион' },
    { id: 'sagittarius', name: '♐ Стрелец' },
    { id: 'capricorn', name: '♑ Козерог' },
    { id: 'aquarius', name: '♒ Водолей' },
    { id: 'pisces', name: '♓ Рыбы' },
  ];

  return (
    <Layout>
      {/* Header */}
      <div className="pt-6 pb-4 px-6">
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Настройки</h1>
            <p className="text-purple-200 text-sm">Управление приложением</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Профиль пользователя */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
          <div className="flex items-center space-x-3 mb-4">
            <User className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Профиль</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Дата рождения</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => handleBirthDateChange(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-xl p-3 text-white"
              />
            </div>

            <div>
              <label className="text-gray-300 text-sm mb-2 block">Знак зодиака</label>
              <select
                value={zodiacSign}
                onChange={(e) => setZodiacSign(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-xl p-3 text-white"
              >
                <option value="">Выберите знак</option>
                {zodiacSigns.map(sign => (
                  <option key={sign.id} value={sign.id}>{sign.name}</option>
                ))}
              </select>
            </div>

            <button
              onClick={saveSettings}
              className="w-full bg-purple-600 text-white font-bold py-3 rounded-xl hover:bg-purple-700 transition-colors"
            >
              Сохранить настройки
            </button>
          </div>
        </div>

        {/* Статистика */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
          <div className="flex items-center space-x-3 mb-4">
            <Heart className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Статистика</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-purple-500/20 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">{userData.readings.length}</div>
              <div className="text-gray-300 text-sm">Раскладов</div>
            </div>
            <div className="bg-blue-500/20 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">{userData.horoscopes.length}</div>
              <div className="text-gray-300 text-sm">Гороскопов</div>
            </div>
          </div>
        </div>

        {/* Опасная зона */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-red-500/30">
          <div className="flex items-center space-x-3 mb-4">
            <Trash2 className="w-6 h-6 text-red-400" />
            <h2 className="text-xl font-bold text-white">Очистка данных</h2>
          </div>

          <p className="text-gray-300 text-sm mb-4">
            Удалить всю историю раскладов и гороскопов. Это действие нельзя отменить.
          </p>

          <button
            onClick={clearAllData}
            className="w-full bg-red-500/20 text-red-400 font-bold py-3 rounded-xl hover:bg-red-500/30 transition-colors border border-red-500/30"
          >
            Удалить все данные
          </button>
        </div>

        {/* Информация о приложении */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white">О приложении</h2>
          </div>

          <div className="space-y-2 text-gray-300 text-sm">
            <p><strong>Версия:</strong> 1.0.0</p>
            <p><strong>Данные:</strong> Хранятся локально на устройстве</p>
            <p><strong>Конфиденциальность:</strong> 100% анонимность</p>
            <p className="text-purple-300 mt-3">Astromemo - ваш личный помощник в мире таро и астрологии</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}