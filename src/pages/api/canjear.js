import { WEB3FORMS_KEY } from 'astro:env/server';

export const prerender = false;

export async function POST({ request }) {
  if (!WEB3FORMS_KEY) {
    console.error('Falta la variable de entorno WEB3FORMS_KEY');
    return new Response(JSON.stringify({ ok: false }), { status: 500 });
  }

  const { title, message } = await request.json();

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `🌹 ${title}`,
      from_name: '24 Días Contigo',
      message,
    }),
  });

  const data = await res.json();
  return new Response(JSON.stringify({ ok: Boolean(data.success) }), {
    status: res.ok ? 200 : 500,
  });
}
