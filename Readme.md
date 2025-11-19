# 🔮 Astromemo - Мобильное приложение Таро и Астрологии

<div align="center">

![Astromemo Banner](https://img.shields.io/badge/Astromemo-Tarot%20%26%20Astrology-purple?style=for-the-badge&logo=stars&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14.0-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Мгновенные расклады Таро и персональные гороскопы в вашем кармане**

[Особенности](#-особенности) • [Демо](#-демо) • [Установка](#-установка) • [Использование](#-использование) • [Технологии](#-технологии)

</div>

## 📱 О приложении

Astromemo - это современное мобильное приложение для гаданий на картах Таро и получения персональных гороскопов. Приложение разработано с фокусом на пользовательский опыт и работает полностью оффлайн, сохраняя все ваши данные локально на устройстве.

### 🎯 Ключевые преимущества

- ⚡ **Мгновенные результаты** - расклады и гороскопы в один клик
- 🔒 **100% анонимность** - все данные хранятся только на вашем устройстве
- ♾️ **Безлимитное использование** - неограниченное количество раскладов
- 🎨 **iOS-стиль дизайн** - красивый glassmorphism интерфейс
- 📱 **Оптимизация для мобилок** - идеально для Telegram Mini Apps

## ✨ Особенности

### 🎴 Модуль Таро
- **4 типа раскладов**: На день, Любовь, Карьера, На год
- **78 карт в колоде** с детальными описаниями
- **AI-расшифровка** автоматически генерирует интерпретацию
- **Перевернутые карты** с отдельными значениями
- **История раскладов** с возможностью просмотра

### ⭐ Модуль Гороскопа
- **12 знаков зодиака** с точными датами
- **Персональный прогноз** на сегодня
- **Детали по сферам**: Любовь, Карьера, Финансы, Здоровье
- **Счастливое число дня**
- **Автоматическое определение** знака по дате рождения

### 📊 Дополнительные функции
- **Полная история** всех раскладов и гороскопов
- **Настройки профиля** - дата рождения и знак зодиака
- **Статистика использования**
- **Локальное хранение** данных (localStorage)
- **Анимации и вибрации** для лучшего UX

## 🚀 Демо

### Скриншоты приложения

| Главная страница | Расклад Таро | Гороскоп |
|------------------|--------------|----------|
| ![Главная](https://via.placeholder.com/300x600/1a0933/ffffff?text=Astromemo+Home) | ![Таро](https://via.placeholder.com/300x600/1a0933/ffffff?text=Tarot+Reading) | ![Гороскоп](https://via.placeholder.com/300x600/1a0933/ffffff?text=Horoscope) |

| История | Настройки |
|---------|-----------|
| ![История](https://via.placeholder.com/300x600/1a0933/ffffff?text=History) | ![Настройки](https://via.placeholder.com/300x600/1a0933/ffffff?text=Settings) |

## 🛠️ Установка

### Предварительные требования
- Node.js 18+ (рекомендуется 20+)
- npm или yarn
- Git

### Локальная установка

1. **Клонируйте репозиторий**
   ```bash
   git clone https://github.com/your-username/astromemo.git
   cd astromemo

   astromemo/
├── src/
│   ├── app/                    # Страницы Next.js 14 (App Router)
│   │   ├── page.tsx           # Главная страница
│   │   ├── tarot/
│   │   │   └── page.tsx       # Страница Таро
│   │   ├── horoscope/
│   │   │   └── page.tsx       # Страница гороскопа
│   │   ├── history/
│   │   │   └── page.tsx       # История раскладов
│   │   └── settings/
│   │       └── page.tsx       # Настройки
│   ├── components/            # React компоненты
│   │   ├── common/           # Общие компоненты
│   │   │   ├── Layout.tsx    # Основной layout
│   │   │   └── BottomNav.tsx # Нижняя навигация
│   │   └── tarot/            # Компоненты Таро
│   │       ├── CardSelection.tsx
│   │       └── TarotReading.tsx
│   ├── data/                 # Статические данные
│   │   └── tarotCards.ts     # Данные карт Таро
│   ├── hooks/               # Кастомные React хуки
│   │   └── useVibration.ts  # Хук для вибрации
│   ├── types/               # TypeScript типы
│   │   └── index.ts
│   └── utils/               # Вспомогательные функции
│       ├── storage.ts       # Работа с localStorage
│       └── animations.ts    # Анимации
├── public/                  # Статические файлы
├── package.json
└── tailwind.config.js       # Конфигурация Tailwind CSS