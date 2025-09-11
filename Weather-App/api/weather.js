export default async function handler(req, res) {
  const { city } = req.query;

  const apiKey = process.env.API_KEY;
  const apiHost = "open-weather13.p.rapidapi.com";
  const url = `https://${apiHost}/city?city=${encodeURIComponent(city)}&lang=EN`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": apiHost,
      },
    });

    if (!response.ok) {
      throw new Error(`Weather API request failed: ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}