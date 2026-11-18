module.exports = async (req, res) => {
  const { number } = req.query;

  if (!number) {
    return res.status(400).json({ error: 'Phone number is required' });
  }

  try {
    const apiUrl = `https://nid.proo.one/sms.php?number=${encodeURIComponent(number)}`;
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    const data = await response.text();

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(response.status).send(data);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to connect to the API',
      details: error.message
    });
  }
};
