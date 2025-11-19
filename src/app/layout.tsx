import './globals.css'

export const metadata = {
  title: 'Astromemo - Таро и Астрология',
  description: 'Мобильное приложение для гаданий на картах Таро и персональных гороскопов',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className="h-full" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="h-full bg-slate-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}