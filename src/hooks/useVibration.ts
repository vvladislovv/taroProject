import { useCallback } from 'react';

export const useVibration = () => {
  const vibrate = useCallback((pattern: number | number[] = 50) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch (error) {
        // Вибрация не поддерживается или произошла ошибка
        console.log('Vibration not supported');
      }
    }
  }, []);

  return { vibrate };
};