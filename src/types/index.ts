export interface TarotCard {
  id: string;
  name: string;
  description: string;
  meaning: string;
  reversedMeaning: string;
  reversed: boolean;
  image: string;
}

export interface TarotReading {
  id: string;
  type: 'daily' | 'love' | 'career' | 'year';
  cards: TarotCard[];
  date: string;
  interpretation: string;
}

export interface Horoscope {
  id: string;
  sign: string;
  date: string;
  prediction: string;
  mood: string;
  luckyNumber: number;
  love: string;
  career: string;
  health: string;
  finance: string;
}

export interface UserData {
  birthDate: string;
  zodiacSign: string;
  readings: TarotReading[];
  horoscopes: Horoscope[];
}