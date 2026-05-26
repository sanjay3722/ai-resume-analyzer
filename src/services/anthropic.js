const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
const API_URL = "https://api.anthropic.com/v1/messages";

export async function analyzeResume(pdfBase64, jobDescription = "") {
  const prompt = `You are a professional resume reviewer.
Analyze this resume PDF thoroughly.
${jobDescription ? `Compare it against this job description:\n"""\n${jobDescription}\n"""` : ""}

Return ONLY a JSON object with this structure:
{
  "overall_score": <0-100>,
  "ats_score": <0-100>,
  ${jobDescription ? '"jd_match": <0-100>,' : ""}
  "strengths": ["..."],
  "improvements": ["..."],
  "missing_keywords": ["..."],
  "strong_keywords": ["..."],
  "summary": "...",
  "quick_wins": ["..."]
}`;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "document",
              source: {
                type: "base64",
                media_type: "application/pdf",
                data: pdfBase64,
              },
            },
            { type: "text", text: prompt },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "API request failed");
  }

  const data = await response.json();
  const text = data.content.map((block) => block.text || "").join("");

  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}
