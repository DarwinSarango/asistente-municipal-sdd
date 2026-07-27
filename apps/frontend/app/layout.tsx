import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Asistente Municipal',
  description: 'Consulta requisitos de trámites municipales con asistente virtual'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
