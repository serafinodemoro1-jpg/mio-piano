export const metadata = {
  title: 'Il Mio Piano Alimentare',
  appleWebApp: { capable: true, title: 'Piano Pasti', statusBarStyle: 'default' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body style={{ fontFamily: '-apple-system, sans-serif', background: '#f0fdf4', color: '#1e293b', margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
