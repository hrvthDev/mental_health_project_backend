const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const chatHandler = async (req, res) => {
  try {
    const { conversation } = req.body;
    if (!Array.isArray(conversation)) {
      return res.status(400).json({ error: "conversation tömb kell" });
    }

    const systemPrompt = `
      You are a supportive, empathetic assistant focusing on mental health.
      Be warm, caring, and encouraging. 
      Offer coping ideas, and remind users you are not a substitute for professional help.
      If they mention self-harm, remind them to call emergency number (112 in Hungary).
    `;

    const messages = [{ role: "system", content: systemPrompt }, ...conversation];

    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        temperature: 0.8,
      }),
    });

    const data = await resp.json();
    const reply = data.choices?.[0]?.message?.content || "Nincs válasz.";

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
};

module.exports = chatHandler;