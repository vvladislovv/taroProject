import { UserData, TarotReading, Horoscope } from '@/types';

const STORAGE_KEY = 'astromemo-app-data';

// Инициализация начальных данных
const initialData: UserData = {
  birthDate: '',
  zodiacSign: '',
  readings: [],
  horoscopes: []
};

// Функция для безопасного доступа к localStorage
const getSafeStorage = () => {
  if (typeof window === 'undefined') {
    return null;
  }
  return localStorage;
};

// Валидация данных пользователя
const validateUserData = (data: any): UserData => {
  if (!data || typeof data !== 'object') {
    return initialData;
  }

  return {
    birthDate: typeof data.birthDate === 'string' ? data.birthDate : '',
    zodiacSign: typeof data.zodiacSign === 'string' ? data.zodiacSign : '',
    readings: Array.isArray(data.readings) ? data.readings : [],
    horoscopes: Array.isArray(data.horoscopes) ? data.horoscopes : []
  };
};

export const storage = {
  // Получить все данные пользователя
  getUserData: (): UserData => {
    const storage = getSafeStorage();
    if (!storage) return initialData;
    
    try {
      const data = storage.getItem(STORAGE_KEY);
      if (!data) return initialData;
      
      const parsed = JSON.parse(data);
      return validateUserData(parsed);
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      // Пытаемся очистить поврежденные данные
      try {
        storage.removeItem(STORAGE_KEY);
      } catch (e) {
        console.error('Error clearing corrupted data:', e);
      }
      return initialData;
    }
  },

  // Сохранить все данные пользователя
  saveUserData: (data: UserData): void => {
    const storage = getSafeStorage();
    if (!storage) {
      console.warn('localStorage is not available');
      return;
    }
    
    try {
      const validated = validateUserData(data);
      storage.setItem(STORAGE_KEY, JSON.stringify(validated));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      // Если ошибка из-за переполнения, удаляем старые данные
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        console.warn('Storage quota exceeded, clearing old data');
        try {
          const userData = storage.getUserData();
          // Оставляем только последние 25 раскладов и 15 гороскопов
          userData.readings = userData.readings.slice(0, 25);
          userData.horoscopes = userData.horoscopes.slice(0, 15);
          storage.setItem(STORAGE_KEY, JSON.stringify(userData));
        } catch (e) {
          console.error('Error clearing old data:', e);
        }
      }
    }
  },

  // Добавить расклад Таро
  addReading: (reading: Omit<TarotReading, 'id'>): void => {
    const userData = storage.getUserData();
    const newReading: TarotReading = {
      ...reading,
      id: Date.now().toString()
    };
    
    userData.readings.unshift(newReading);
    userData.readings = userData.readings.slice(0, 50);
    storage.saveUserData(userData);
  },

  // Добавить гороскоп
  addHoroscope: (horoscope: Omit<Horoscope, 'id'>): void => {
    const userData = storage.getUserData();
    const newHoroscope: Horoscope = {
      ...horoscope,
      id: Date.now().toString()
    };
    
    userData.horoscopes.unshift(newHoroscope);
    userData.horoscopes = userData.horoscopes.slice(0, 30);
    storage.saveUserData(userData);
  },

  // Обновить данные пользователя
  updateUserInfo: (birthDate: string, zodiacSign: string): void => {
    const userData = storage.getUserData();
    userData.birthDate = birthDate;
    userData.zodiacSign = zodiacSign;
    storage.saveUserData(userData);
  },

  // Получить историю раскладов
  getReadings: (): TarotReading[] => {
    return storage.getUserData().readings;
  },

  // Получить историю гороскопов
  getHoroscopes: (): Horoscope[] => {
    return storage.getUserData().horoscopes;
  },

  // Очистить историю
  clearHistory: (type: 'readings' | 'horoscopes' | 'all'): void => {
    const userData = storage.getUserData();
    
    if (type === 'readings' || type === 'all') {
      userData.readings = [];
    }
    if (type === 'horoscopes' || type === 'all') {
      userData.horoscopes = [];
    }
    
    storage.saveUserData(userData);
  },

  // Получить настройки
  getSettings: () => {
    const userData = storage.getUserData();
    return {
      birthDate: userData.birthDate,
      zodiacSign: userData.zodiacSign,
      readingsCount: userData.readings.length,
      horoscopesCount: userData.horoscopes.length
    };
  }
};