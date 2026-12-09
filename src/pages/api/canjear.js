export const prerender = false;

     export async function POST({ request }) {
       const { title, message } = await request.json();
       const web3formsKey = import.meta.env.WEB3FORMS_KEY || 'b5f1866e-2f02-4684-9395-20a7eb0f0287';

       const res = await fetch('https://api.web3forms.com/submit', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
         body: JSON.stringify({
           access_key: web3formsKey,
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