import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
// src/pages/api/canjear.js
var canjear_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
async function POST({ request }) {
	const { title, message } = await request.json();
	const res = await fetch("https://api.web3forms.com/submit", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json"
		},
		body: JSON.stringify({
			access_key: "b5f1866e-2f02-4684-9395-20a7eb0f0287",
			subject: `🌹 ${title}`,
			from_name: "24 Días Contigo",
			message
		})
	});
	const data = await res.json();
	return new Response(JSON.stringify({ ok: Boolean(data.success) }), { status: res.ok ? 200 : 500 });
}
// \0virtual:astro:page:src/pages/api/canjear@_@js
var page = () => canjear_exports;
export { page };
