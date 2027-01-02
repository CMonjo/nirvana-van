import { track } from '@vercel/analytics';
import { sendGAEvent } from '@next/third-parties/google';

// Compte une demande envoyée, dans Google Analytics et Vercel.
// Ne jamais y mettre de nom, d'e-mail ni de message du client.
export default function trackLead(
  form: 'quote' | 'contact',
  details: { locale: string; product?: string }
) {
  // Un souci de mesure ne doit jamais gêner l'envoi du formulaire
  try {
    sendGAEvent('event', 'generate_lead', { form, ...details });
    track(form === 'quote' ? 'Devis envoyé' : 'Contact envoyé', details);
  } catch (error) {
    console.warn(error);
  }
}
