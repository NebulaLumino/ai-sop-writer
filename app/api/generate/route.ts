import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY is not set");
  return new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey });
}

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    if (!input?.trim()) {
      return NextResponse.json({ error: "Input is required." }, { status: 400 });
    }

    const client = getClient();

    const systemPrompt = `You are an expert SOP (Standard Operating Procedure) writer. Given a process description, generate a comprehensive, professional SOP document with the following structure:

# SOP Title
## 1. Purpose
## 2. Scope
## 3. Definitions
## 4. Responsibilities (RACI Matrix)
## 5. Required Tools & Equipment
## 6. Procedure (Step-by-step with estimated times)
   - Include decision points marked with [DECISION]
   - Include safety/warning callouts marked with ⚠️ WARNING
   - Include quality control checkpoints marked with ✓ QC CHECK
## 7. Decision Tree / Branching Logic
## 8. Forms / Checklists
## 9. Version History

Write in clear, professional language. Be specific with time estimates per step.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: input },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content || "No result generated.";
    return NextResponse.json({ result, title: "Standard Operating Procedure" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
