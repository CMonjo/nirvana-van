import { NextRequest, NextResponse } from 'next/server';
import { escapeHtml } from '@/utils/escapeHtml';
const brevo = require('@getbrevo/brevo');
import * as config from '@/config';

export async function POST(request: NextRequest) {
  try {
    const {
      firstname,
      lastname,
      phone,
      email,
      message,
      subject,
      locale,
      nv_check,
    } = await request.json();

    // Only bots fill in the hidden field: pretend it worked, send nothing
    if (nv_check) {
      return NextResponse.json({ message: 'messageSent' }, { status: 200 });
    }

    let apiInstance = new brevo.TransactionalEmailsApi();
    let apiKey = apiInstance.authentications['apiKey'];
    apiKey.apiKey = process.env.BREVO_API_KEY;
    let sendSmtpEmail = new brevo.SendSmtpEmail();

    if (!firstname || !lastname || !email || !message || !subject) {
      return NextResponse.json({ error: 'missingFields' }, { status: 400 });
    }

    sendSmtpEmail.subject = `Nouveau message de ${firstname} ${lastname?.toUpperCase()} (${email})`;
    sendSmtpEmail.htmlContent = `
        <p>Nouvelle demande de contact.</p>
        <p><strong>Contact :</strong> ${escapeHtml(firstname)} ${escapeHtml(lastname?.toUpperCase())} (${escapeHtml(email)})</p>
        <p><strong>Téléphone :</strong> ${escapeHtml(phone || 'Non renseigné')}</p>
        <p><strong>Sujet :</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message :</strong> ${escapeHtml(message)}</p>
        <p><strong>Langue utilisée:</strong> ${escapeHtml(locale)}</p>
      `;
    sendSmtpEmail.sender = {
      name: 'Nirvana Van - message de contact',
      email: 'no-reply@nirvana-van.com',
    };
    sendSmtpEmail.to = [{ email: config.mailContact, name: 'Nirvana Van' }];
    sendSmtpEmail.replyTo = {
      email: email,
      name: firstname + ' ' + lastname?.toUpperCase(),
    };

    await apiInstance.sendTransacEmail(sendSmtpEmail);
    return NextResponse.json({ message: 'messageSent' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: null }, { status: 500 });
  }
}
