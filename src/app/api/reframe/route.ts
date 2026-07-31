import { NextRequest, NextResponse } from "next/server";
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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { situation, values, whyReason } = body;

    if (!situation) {
      return NextResponse.json({ error: "Situation is required" }, { status: 400 });
    }

    const ai = getAiClient();

    if (!ai) {
      const valueStr = values && values.length > 0 ? values.join(", ") : "내 삶의 소중한 가치";
      const whyStr = whyReason ? ` (${whyReason})` : "";
      const cleaned = situation
        .replace(/어쩔 수 없이/g, "")
        .replace(/어쩔수없이/g, "")
        .replace(/남 때문에/g, "")
        .replace(/~해야만 했다/g, "")
        .replace(/해야만 했다/g, "")
        .replace(/때문에/g, "대신")
        .trim();
      const fallback = `나는 내가 지키고자 하는 ${valueStr}${whyStr}의 가치를 실천하기 위해, 오늘 ${cleaned} 상황을 스스로 주체적으로 선택해서 완수해낸 사람이다.`;
      return NextResponse.json({ reframe: fallback, isFallback: true });
    }

    const valueText = values && values.length > 0 ? values.join(", ") : "나의 주체성과 소중한 가치";
    const whyText = whyReason ? `가치를 지켜내고자 하는 이유: "${whyReason}"` : "";

    const prompt = `사용자가 작성한 피동적/수동적 고통 상황 기록: "${situation}"
연결한 핵심 내적 가치: "${valueText}"
${whyText}

인지적 재구의(Wise Intervention / Value-Anchored Reframing) 심리학 기법을 활용하여, 위 상황을 '내 삶의 가치를 지키기 위해 내가 주체적으로 선택한 행동'으로 전환해 주세요.

[변환 구조 규칙]
- 기본 어조: "나는 내가 소중히 여기는 [핵심 가치 및 이유]를 위해, 오늘 이 [상황/행동]을 스스로 선택해서 해낸 주체적인 사람이다."
- 1. "어쩔 수 없이", "남 때문에", "~해야만 했다" 등의 피해자적/수동적 어조를 완벽히 제거하세요.
- 2. 명사형 정체성(Self-Identity)과 당당한 자율성이 느껴지도록 1~2문장의 따뜻하고 단단한 한국어로 작성하세요.
- 3. 부연설명이나 마크다운 없이 오직 변환된 주체적 자율 확언 문장만 출력하세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const reframeText = response.text?.trim() || situation;
    return NextResponse.json({ reframe: reframeText });
  } catch (err: any) {
    console.error("Reframe error:", err);
    return NextResponse.json(
      {
        error: "Failed to generate AI reframing",
        fallback: `나는 내가 지키고자 하는 소중한 가치를 실천하기 위해, 오늘 이 상황을 주체적으로 선택해서 이겨냈다.`,
      },
      { status: 500 }
    );
  }
}
