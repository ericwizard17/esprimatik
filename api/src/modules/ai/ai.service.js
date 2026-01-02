import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

export async function scoreJokeWithAI(jokeText) {
    try {
        const prompt = `You are a professional stand-up comedy judge.

Evaluate the following joke and give a score between 0 and 100.

Criteria:
- Originality (30%)
- Punchline strength (30%)
- Natural flow (20%)
- Audience impact (20%)

Joke:
"${jokeText}"

Only respond with a number between 0 and 100.`;

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.3,
            max_tokens: 10
        });

        const score = Number(response.choices[0].message.content.trim());
        return isNaN(score) ? null : Math.min(100, Math.max(0, score));
    } catch (error) {
        console.error("AI scoring error:", error);
        return null;
    }
}

export async function improveJokeWithAI(jokeText) {
    try {
        const prompt = `You are a professional stand-up comedian and comedy coach.

Improve the joke below WITHOUT changing its core idea.
Make it sharper, funnier, and more impactful.

Original joke:
"${jokeText}"

Return only the improved joke, nothing else.`;

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7,
            max_tokens: 200
        });

        return response.choices[0].message.content.trim();
    } catch (error) {
        console.error("AI improvement error:", error);
        throw new Error("Failed to improve joke");
    }
}

export async function checkHateSpeech(content) {
    try {
        const prompt = `You are a content moderation AI.

Analyze this joke for hate speech targeting:
- Race, ethnicity, nationality
- Religion
- Gender, sexual orientation
- Disabilities

Joke: "${content}"

Respond with JSON:
{
  "isHateSpeech": boolean,
  "confidence": 0-100,
  "severity": "low|medium|high"
}`;

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" },
            temperature: 0.2
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("Hate speech detection error:", error);
        return { isHateSpeech: false, confidence: 0, severity: "low" };
    }
}
