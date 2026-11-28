export default async function handler(req, res) {
  const targetPath = req.url.replace(/^\/api\/iss\/proxy/, '').replace(/^\/iss/, '');
  const targetUrl = `https://moex.com{targetPath}`;

  try {
    const response = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    const text = await response.text();
    res.setHeader('Content-Type', response.headers.get('content-type') || 'application/json; charset=utf-8');
    res.status(response.status).send(text);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
}
