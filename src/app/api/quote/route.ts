import { NextRequest, NextResponse } from 'next/server';
import { escapeHtml } from '@/utils/escapeHtml';
const brevo = require('@getbrevo/brevo');
import * as envConfig from '@/config';

const style = `<style>
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;700&display=swap');
        body {
          font-family: 'Montserrat', sans-serif;
        }
        .divider {
          border: none;
          border-top: 1px solid #F5F5F5;
          margin: 10px 0;
        }
        .title {
          font-weight: 300;
          font-size: 10px;
          display: block;
          margin-bottom: 5px;
        }
        .option {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          margin-bottom: 5px;
        }
        .option strong {
          font-weight: 500;
        }
        .price {
          font-weight: 400;
        }
      </style>`;

function generateCustomerHTML(
  product: string,
  firstname: string,
  lastname: string,
  email: string,
  phone?: string,
  message?: string,
  locale?: string
): string {
  return `
        ${style}
        <p>Nouvelle configuration pour ${escapeHtml(product)}.</p>
        <p><strong>Contact :</strong> ${escapeHtml(firstname)} ${escapeHtml(lastname)}</p>
        <p><strong>Téléphone :</strong> ${escapeHtml(phone || 'Non renseigné')}</p>
        <p><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p><strong>Message :</strong> ${escapeHtml(message || 'Aucun message renseigné')}</p>
        <p><strong>Langue utilisée:</strong> ${escapeHtml(locale)}</p>
      `;
}

function generateConfigHTML(data: any[]): string {
  return `
      ${style}
      ${data
        .map((item) => {
          const optionsContent = item.options
            .map(
              (option: { key: string; price: string }) => `
                <div class="option">
                  <span><strong>${escapeHtml(option.key)}</strong></span>
                  <span class="price">${escapeHtml(option.price)}</span>
                </div>
              `
            )
            .join('');
          if (item.name) {
            return `
              <hr class="divider">
              <span class="title">${escapeHtml(item.name)}</span>
              ${optionsContent}
            `;
          }
          return optionsContent;
        })
        .join('')}
    `;
}

export async function POST(request: NextRequest) {
  try {
    const {
      firstname,
      lastname,
      phone,
      email,
      message,
      config,
      total,
      product,
      mailSubject,
      mailMessage,
      locale,
      nv_check,
    } = await request.json();

    // Only bots fill in the hidden field: pretend it worked, send nothing
    if (nv_check) {
      return NextResponse.json({ message: 'success' }, { status: 200 });
    }

    let apiInstance = new brevo.TransactionalEmailsApi();
    let apiKey = apiInstance.authentications['apiKey'];
    apiKey.apiKey = process.env.BREVO_API_KEY;

    if (!firstname || !lastname || !email) {
      return NextResponse.json({ error: 'missingFields' }, { status: 400 });
    }

    //For customer
    await apiInstance.sendTransacEmail({
      to: [{ email, firstname: `${firstname} ${lastname}` }],
      templateId: 2,
      sender: {
        name: 'Nirvana Van',
        email: 'no-reply@nirvana-van.com',
      },
      params: {
        subject: mailSubject,
        mailMessage,
        product,
        total,
        html: generateConfigHTML(config),
      },
    });

    //For us
    apiInstance.sendTransacEmail({
      sender: {
        name: 'Nirvana Van',
        email: 'no-reply@nirvana-van.com',
      },
      to: [{ email: envConfig.mailContact, name: 'Nirvana Van' }],
      replyTo: {
        email: email,
        name: firstname + ' ' + lastname,
      },
      templateId: 2,
      params: {
        internal: true,
        subject: mailSubject,
        mailMessage,
        product,
        total,
        customer: generateCustomerHTML(
          product,
          firstname,
          lastname,
          email,
          phone,
          message,
          locale
        ),
        html: generateConfigHTML(config),
      },
    });

    return NextResponse.json({ message: 'success' }, { status: 200 });
  } catch (error) {
    console.log('Error sending email', error);
    return NextResponse.json({ error: null }, { status: 500 });
  }
}
