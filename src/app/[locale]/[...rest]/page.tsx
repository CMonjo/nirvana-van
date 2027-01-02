import { notFound } from 'next/navigation';

// Toute adresse inconnue affiche la page d'erreur dans la langue du visiteur
export default function CatchAll() {
  notFound();
}
