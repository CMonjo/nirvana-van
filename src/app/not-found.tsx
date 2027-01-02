// Secours pour les rares adresses sans langue (les autres passent par
// [locale]/not-found.tsx).
export default function NotFound() {
  return (
    <html lang='fr'>
      <body
        style={{
          fontFamily: 'sans-serif',
          textAlign: 'center',
          padding: '20vh 1rem',
        }}
      >
        <h1>Page introuvable</h1>
        <p>Cette page n&apos;existe pas ou a changé d&apos;adresse.</p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href='/'>Retour à l&apos;accueil</a>
      </body>
    </html>
  );
}
