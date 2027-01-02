import { ReactNode } from 'react';

// Les balises <html> et <body> sont dans [locale]/layout.tsx, pour que la
// langue déclarée soit la bonne.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
