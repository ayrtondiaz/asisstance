export default async function handler(req, res) {
  const SHEETS_URL = process.env.SHEETS_API_URL;

  if (!SHEETS_URL) {
    return res.status(500).json({ error: "SHEETS_API_URL not configured" });
  }

  const { action, data } = req.query;

  if (!action) {
    return res.status(400).json({ error: "Missing action parameter" });
  }

  try {
    let url = `${SHEETS_URL}?action=${action}`;
    if (data) {
      url += `&data=${encodeURIComponent(data)}`;
    }

    const response = await fetch(url, { redirect: "follow" });
    const json = await response.json();

    res.setHeader("Access-Control-Allow-Origin", "*");
    return res.status(200).json(json);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
