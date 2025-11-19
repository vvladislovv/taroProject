/** @type {import('next').NextConfig} */
const nextConfig = {
  // Для Telegram Mini App
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://telegram.org;",
          },
        ],
      },
    ];
  },
  // Подавление предупреждений о hydration от расширений браузера
  reactStrictMode: true,
  // Игнорирование предупреждений о неизвестных атрибутах от расширений браузера
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
};


module.exports = nextConfig;

