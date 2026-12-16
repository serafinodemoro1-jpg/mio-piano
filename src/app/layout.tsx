export const metadata = { title: 'Il Mio Piano Alimentare' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body style={{ fontFamily: 'sans-serif', background: '#f8fafc', margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
