const apiKey = process.env.HAMUGAO_API_KEY;
if (!apiKey) {
  console.error('Set HAMUGAO_API_KEY to your hmg-live-... key.');
  process.exit(1);
}

const res = await fetch('https://hamugao.com/api/v1/responses', {
  method: 'POST',
  headers: {
    'content-type': 'application/json',
    authorization: `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model: 'hamugao-1-flash',
    input: 'Reply with OK and your model name.',
  }),
});

if (!res.ok) {
  console.error('Request failed:', res.status, await res.text());
  process.exit(1);
}

const data = await res.json();
console.log('Connected to Hamugao AI /api/v1/responses:', JSON.stringify(data.output_text ?? data.output, null, 2));
