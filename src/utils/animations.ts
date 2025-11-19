export const animations = {
  // Анимация появления карт
  cardAppear: (index: number) => ({
    initial: { 
      opacity: 0, 
      scale: 0.8, 
      y: 50,
      rotate: index % 2 === 0 ? -10 : 10 
    },
    animate: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      rotate: 0 
    },
    transition: { 
      duration: 0.6, 
      delay: index * 0.1,
      type: "spring",
      stiffness: 100
    }
  }),

  // Анимация переворота карты
  cardFlip: {
    initial: { rotateY: 0 },
    animate: { rotateY: 180 },
    transition: { duration: 0.6 }
  },

  // Анимация появления страницы
  pageSlide: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.3 }
  },

  // Анимация пульсации для кнопок
  pulse: {
    animate: { 
      scale: [1, 1.05, 1],
    },
    transition: { 
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};