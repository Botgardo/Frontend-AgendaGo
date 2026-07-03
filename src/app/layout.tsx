import "./globals.css";
import { Sora, Inter } from 'next/font/google'

const sora = Sora({
     subsets: ['latin'],
     variable: '--font-family-sora',
})

const inter = Inter({
     subsets: ['latin'],
     variable: '--font-family-inter',
})


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${sora.variable} ${inter.variable}`}>
      <head>
      </head>
      <body >
        {/*Aqui va todo el contenido de la pagina */}
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
