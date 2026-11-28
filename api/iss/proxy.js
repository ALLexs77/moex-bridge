export default async function handler(req, res) {
  const path = Array.isArray(req.query.path) ? req.query.path.join('/') : (req.query.path || '');
  const url = new URL(req.url, `http://${req.headers.host}`);
  url.searchParams.delete('path');
  const query = url.searchParams.toString();
  const targetUrl = `https://moex.com{path}${query ? '?' + query : ''}`;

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
