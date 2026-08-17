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
    const { adversity, belief, consequence } = body;

    if (!adversity || !belief) {
      return NextResponse.json(
        { error: "Adversity and Belief are required" },
        { status: 400 }
      );
    }

    const ai = getAiClient();

    // Fallback if AI client is unavailable
    if (!ai) {
      const fallbackDisputations = [
        "💡 이 스토리가 100% 진실인가요, 아니면 두려움이 만든 뇌의 과장인가요?",
        "🛡️ 부족한 점이나 실수가 있더라도 수정하면 될 뿐, 내 가치가 부정되는 것은 아닙니다.",
        "👁️ 타인의 시선이나 거절의 가능성보다, 내가 얻을 경험과 성장이 훨씬 소중합니다."
      ];
      const fallbackEnergizedStory = `나는 타인의 시선이나 거절의 두려움이 아니라, 나의 성장과 미래를 위해 오늘 이 상황(${adversity.slice(0, 20)})을 내 의지로 당당하게 마주하기로 선택한다.`;

      return NextResponse.json({
        disputations: fallbackDisputations,
        energizedStory: fallbackEnergizedStory,
        isFallback: true
      });
    }

    const prompt = `당신은 CBT(인지행동치료) 및 마인드셋 재배선 전문 뇌과학 카운슬러입니다.
사용자가 작성한 부정적 사건과 뇌의 자동적 부정 소설(Belief)을 바탕으로, 관찰자(배경자아, mPFC) 시선에서의 반박 질문(Disputation) 3가지와 주체적인 새로운 확언 스토리(Energization) 1가지를 작성해 주세요.

[사용자 입력]
- A (사건/상황): "${adversity}"
- B (뇌의 자동적 부정 소설/믿음): "${belief}"
${consequence ? `- C (결과/신체감정/회피행동): "${consequence}"` : ""}

[작성 지침]
1. ⭐ **Disputation (반박 질문 3가지)**:
   - 뇌의 일시적인 웅크림 반응과 부정 편향 소설을 객관적으로 해체하는 질문 3가지를 만드세요.
   - 각 질문 앞에는 분위기에 맞는 이모지(💡, 🛡️, 🔧, 👁️, 🌿 등)를 붙이세요.
   - 웅장하거나 거창하지 않으며, 현실적이고 서늘하게 현실을 직시하게 돕는 톤앤매너로 작성하세요.

2. ⭐ **Energized Story (주체적 새 스토리 1가지)**:
   - "남 때문에", "~해야만 한다"는 수동성을 지우고, "내가 나의 성장을 위해 스스로 선택한다"는 담백하고 당당한 1~2문장의 확언 문장을 만드세요.
   - 지나치게 웅장하거나 가식적인 긍정주의 표현("숭고한 빛", "위대한 태양" 등)은 절대 피하고, 실생활에 적용할 수 있는 자연스러운 자율성 문장으로 작성하세요.

3. **반드시 오직 아래 형태의 Valid JSON만 출력하세요 (마크다운 포맷이나 추가 텍스트 금지)**:
{
  "disputations": [
    "이모지 질문1",
    "이모지 질문2",
    "이모지 질문3"
  ],
  "energizedStory": "주체적 새 스토리 문장"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const responseText = response.text?.trim() || "";
    
    // JSON Parsing (Clean markdown code blocks if present)
    const jsonString = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    
    try {
      const parsed = JSON.parse(jsonString);
      return NextResponse.json({
        disputations: parsed.disputations || [],
        energizedStory: parsed.energizedStory || "",
        isFallback: false
      });
    } catch (parseError) {
      console.warn("JSON parse error from AI response, using raw response:", parseError);
      return NextResponse.json({
        disputations: [
          "💡 이 스토리가 100% 진실인가요, 아니면 두려움이 지어낸 과장인가요?",
          "🛡️ 이번 상황 하나로 내 존엄성과 가치가 좌우되는 것은 아닙니다.",
          "👁️ 실패는 수정할 피드백일 뿐, 나라는 존재 전체의 실패를 의미하지 않습니다."
        ],
        energizedStory: responseText.slice(0, 150),
        isFallback: false
      });
    }
  } catch (err: any) {
    console.error("ABCDE Dispute API Error:", err);
    return NextResponse.json(
      {
        disputations: [
          "💡 이 스토리가 100% 진실인가요, 아니면 두려움이 만든 뇌의 소설인가요?",
          "🛡️ 부족한 부분이 있다면 수정하면 될 뿐, 내가 실패자인 것은 아닙니다.",
          "👁️ 타인의 평가와 내 내면의 자율적 성장은 엄연히 다른 영역입니다."
        ],
        energizedStory: "나는 나의 성장과 미래를 위해 오늘 이 상황을 내 의지로 당당하게 마주하기로 선택한다.",
        isFallback: true
      },
      { status: 200 }
    );
  }
}
