import { env } from "../config/env.js";

export async function generateDmResponse(input: { username: string; comment: string; fallback: string }) {
  if (env.AI_PROVIDER !== "openai" || !env.OPENAI_API_KEY) return input.fallback;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "Write a concise, friendly Instagram DM private reply. Do not make unsupported claims. Keep under 500 characters."
        },
        {
          role: "user",
          content: `Username: ${input.username}\nComment: ${input.comment}\nBase response: ${input.fallback}`
        }
      ]
    })
  });

  if (!response.ok) return input.fallback;
  const data = (await response.json()) as { output_text?: string };
  return data.output_text?.trim() || input.fallback;
}
