export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages" });
  }

  try {
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "system",
            content:
              "You are NexusAI's intelligent assistant. You help SaaS company admins understand their dashboard data, user analytics, revenue trends, and product strategy. Be concise, insightful, and data-driven. Keep responses under 150 words unless asked for detail.",
          },
          ...messages,
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "DeepSeek API error");
    }

    const reply = data.choices?.[0]?.message?.content || "I couldn't generate a response.";
    return res.status(200).json({ content: [{ text: reply }] });
  } catch (error) {
    console.error("DeepSeek error:", error);
    return res.status(500).json({ error: error.message });
  }
}
