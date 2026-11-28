module.exports = async (req, res) => {
  const targetPath = req.url.replace(/^\/api\/iss\/proxy/, '').replace(/^\/iss/, '');
  const targetUrl = 'https://moex.com' + targetPath;

  try {
    const response = await fetch(targetUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const text = await response.text();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.status(200).send(text);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
