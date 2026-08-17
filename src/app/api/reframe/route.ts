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
      const fallback = `나는 ${valueStr}${whyStr}를 향한 마음으로, 오늘 ${cleaned} 상황을 내 의지로 선택해서 차근차근 해내고 있다.`;
      return NextResponse.json({ reframe: fallback, isFallback: true });
    }

    const valueText = values && values.length > 0 ? values.join(", ") : "나의 소중한 가치";
    const whyText = whyReason ? `가치를 지켜내고자 하는 이유: "${whyReason}"` : "";

    const prompt = `사용자가 작성한 피동적/수동적 상황 기록: "${situation}"
연결한 내적 가치: "${valueText}"
${whyText}

인지적 재구의(Wise Intervention / Value-Anchored Reframing) 기법을 활용하여, 위 상황을 '내가 소중히 여기는 가치를 위해 스스로 선택한 일상적 행동'으로 리프레이밍해 주세요.

[중요 톤앤매너 규칙]
1. ⭐ **거창하고 웅장한 표현 절대 금지**: "인간의 진정한 행복", "내 삶의 가치를 증명할", "숭고한 과업", "주체적인 실천가이다"처럼 너무 과장되거나 거창해서 부담스러운 표현은 절대 쓰지 마세요.
2. ⭐ **담백하고 자연스러운 일상적 어조**: 억지로 거창하게 포장하지 말고, 실생활에서 스스로 마음을 가다듬을 수 있는 담백하고 따뜻한 톤으로 작성하세요.
   - 예시(좋은 예): "나는 내 직업적 성장을 위해, 오늘 이 포트폴리오 작업을 내 의지로 선택해서 차근차근 해내고 있다."
   - 예시(좋은 예): "나는 가족의 안정을 지키기 위해, 오늘 이 퇴근길과 하루를 스스로 선택해서 마무리했다."
3. **피동 어조 제거**: "어쩔 수 없이", "남 때문에", "~해야 했다" 등의 피해자적 수동 어조를 단정하고 자율적인 어조로 바꾸세요.
4. 부연 설명 없이 오직 1~2문장의 담백한 자율 확언 문장만 출력하세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const reframeText = response.text?.trim() || situation;
    return NextResponse.json({ reframe: reframeText });
  } catch (err: any) {
    console.error("Reframe error:", err);
    return NextResponse.json(
      {
        error: "Failed to generate AI reframing",
        fallback: `나는 내가 중요하게 생각하는 가치를 위해, 오늘 이 일을 내 의지로 선택해서 차근차근 해내고 있다.`,
      },
      { status: 500 }
    );
  }
}
