import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  if (process.env.GEMINI_API_KEY) {
    return new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return null;
};

export async function POST() {
  try {
    const ai = getAiClient();
    if (!ai) {
      return NextResponse.json({
        quote: "어쩔 수 없는 상황 속에서도 선택의 주권은 나에게 있다",
        description: "우리는 항상 상황을 통제할 순 없지만, 그 상황에 어떻게 반응할지는 온전히 우리의 몫입니다.",
      });
    }

    const prompt = `마음의 자율성(Autonomy)과 주체적 삶을 자극하는 깊이 있는 '오늘의 인사이트 명언과 해석'을 작성해 주세요.
출력 형식은 반드시 JSON 형태여야 합니다:
{
  "quote": "짧고 강렬한 한 줄 명언 (20자 내외)",
  "description": "명언에 대한 따뜻하고 심리학적인 부연 설명 (2문장 이내)"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({
      quote: "어쩔 수 없는 상황 속에서도 선택의 주권은 나에게 있다",
      description: "우리는 항상 상황을 통제할 순 없지만, 그 상황에 어떻게 반응할지는 온전히 우리의 몫입니다.",
    });
  }
}
