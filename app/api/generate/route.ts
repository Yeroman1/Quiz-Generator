import { NextResponse } from "next/server";
import OpenAI from "openai";
import { generateProceduralQuiz } from "@/lib/demoQuizData";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      topic,
      count,
      description,
      difficulty,
      apiKey: customApiKey,
      baseURL: customBaseURL,
      model: customModel,
      demoMode,
    } = body;

    if (!topic || typeof topic !== "string" || !topic.trim()) {
      return NextResponse.json({ error: "Please provide a valid quiz topic." }, { status: 400 });
    }

    const safeCount = Math.min(25, Math.max(1, Number(count) || 5));
    const safeDifficulty = ["easy", "medium", "hard"].includes(String(difficulty).toLowerCase())
      ? String(difficulty).toLowerCase()
      : "medium";
    const safeDescription = description ? String(description).trim() : "";
    const mustUseDescription = safeDescription.length > 0;

    const envApiKey =
      process.env.OPENROUTER_API_KEY ||
      process.env.OPENAI_API_KEY ||
      process.env.GROQ_API_KEY;

    const effectiveApiKey =
      customApiKey && !customApiKey.includes("REPLACE_WITH_YOUR_KEY")
        ? customApiKey
        : envApiKey && !envApiKey.includes("REPLACE_WITH_YOUR_KEY")
        ? envApiKey
        : null;

    // If explicit demo mode or no API key available, use high-quality offline generator
    if (demoMode || !effectiveApiKey) {
      const generated = generateProceduralQuiz(
        topic.trim(),
        safeCount,
        safeDifficulty,
        safeDescription
      );
      return NextResponse.json(generated);
    }

    const baseURL =
      customBaseURL ||
      process.env.OPENAI_BASE_URL ||
      (effectiveApiKey.startsWith("sk-or-") || effectiveApiKey.startsWith("sk-openrouter")
        ? "https://openrouter.ai/api/v1"
        : undefined);

    const model =
      customModel ||
      process.env.OPENAI_MODEL ||
      (baseURL?.includes("openrouter") ? "openai/gpt-4o-mini" : "gpt-4o-mini");

    const openai = new OpenAI({
      apiKey: effectiveApiKey,
      baseURL: baseURL,
      defaultHeaders: {
        "HTTP-Referer": process.env.OPENROUTER_SITE_URL || "http://localhost:3000",
        "X-Title": process.env.OPENROUTER_APP_NAME || "AI Quiz Generator",
      },
    });

    const prompt = `
Create a high quality multiple choice quiz.

Topic: ${topic}
Number of questions: ${safeCount}
Difficulty level: ${safeDifficulty}
Focus / Description: ${safeDescription || "No extra description provided."}

Requirements:
1) ${mustUseDescription ? "Every question MUST be directly based on the Focus / Description text." : "Directly test concepts about the Topic."}
2) Align questions strictly to '${safeDifficulty}' difficulty.
3) Provide exactly 4 options per question.
4) Ensure the "answer" field exactly matches one of the 4 strings in "options".
5) Include a clear, informative "explanation" explaining why that answer is correct.
6) Return ONLY a valid JSON object matching this exact schema:

{
  "title": "${topic} Quiz (${safeDifficulty.charAt(0).toUpperCase() + safeDifficulty.slice(1)})",
  "topic": "${topic}",
  "description": "${safeDescription || "No extra description provided."}",
  "difficulty": "${safeDifficulty}",
  "questions": [
    {
      "id": "q1",
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "Option A",
      "explanation": "Detailed explanation here."
    }
  ]
}
`;

    const response = await openai.chat.completions.create({
      model: model,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are an expert educational quiz creator. Return strictly valid JSON containing challenging, accurate multiple choice questions with explanations.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
    });

    let content = response.choices?.[0]?.message?.content?.trim();
    if (!content) {
      // Fallback to procedural generator if model returned blank
      return NextResponse.json(
        generateProceduralQuiz(topic.trim(), safeCount, safeDifficulty, safeDescription)
      );
    }

    // Strip markdown wrappers if any
    if (content.startsWith("```json")) {
      content = content.replace(/^```json\s*/i, "").replace(/\s*```$/i, "");
    } else if (content.startsWith("```")) {
      content = content.replace(/^```\s*/i, "").replace(/\s*```$/i, "");
    }

    const quiz = JSON.parse(content);
    quiz.topic = topic;
    quiz.description = safeDescription || "No extra description provided.";
    quiz.difficulty = safeDifficulty;
    if (!quiz.title) {
      quiz.title = `${topic} Quiz (${safeDifficulty.charAt(0).toUpperCase() + safeDifficulty.slice(1)})`;
    }

    // Ensure IDs and structure
    if (Array.isArray(quiz.questions)) {
      quiz.questions = quiz.questions.map((q: any, idx: number) => ({
        id: q.id || `q-${idx + 1}`,
        question: q.question || `Question ${idx + 1}`,
        options: Array.isArray(q.options) && q.options.length >= 2 ? q.options : ["Option A", "Option B", "Option C", "Option D"],
        answer: q.answer || (q.options ? q.options[0] : "Option A"),
        explanation: q.explanation || "Correct answer identified.",
      }));
    }

    return NextResponse.json(quiz);
  } catch (err: any) {
    console.error("Generate quiz error:", err?.status, err?.message);
    
    // In case of rate limit, invalid key, or OpenAI API failure, fallback gracefully to procedural quiz with notice
    try {
      const fallback = generateProceduralQuiz(
        "Quiz Topic",
        5,
        "medium"
      );
      return NextResponse.json({
        ...fallback,
        _notice: `AI service notice: ${err?.message || "Switched to demo generator"}.`,
      });
    } catch {
      return NextResponse.json(
        { error: `Failed to generate quiz: ${err?.message || "Unknown error"}` },
        { status: 500 }
      );
    }
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "AI Quiz Generator API is active.",
    endpoints: {
      generate: "POST /api/generate",
    },
  });
}
