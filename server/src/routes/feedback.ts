import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { db } from "../db/index.js";

export const feedbackRouter = Router();

const anthropic = new Anthropic();

interface WritingRow {
  id: number;
  title: string;
  content: string;
  topic_title: string | null;
}

interface StudentRow {
  grade: number;
}

const FEEDBACK_SCHEMA = {
  type: "object",
  properties: {
    praise: {
      type: "string",
      description: "학생을 구체적으로 칭찬하는 한두 문장 (한국어, 초등학생이 이해하기 쉬운 표현)",
    },
    spellingIssues: {
      type: "array",
      description: "맞춤법/띄어쓰기 교정 목록. 문제가 없으면 빈 배열.",
      items: {
        type: "object",
        properties: {
          original: { type: "string", description: "원문에서 틀린 부분" },
          suggestion: { type: "string", description: "고친 표현" },
          reason: { type: "string", description: "왜 고쳐야 하는지 쉬운 설명" },
        },
        required: ["original", "suggestion", "reason"],
        additionalProperties: false,
      },
    },
    sentenceTips: {
      type: "array",
      description: "문장을 더 좋게 만들 수 있는 조언 목록 (2~4개)",
      items: { type: "string" },
    },
    overallComment: {
      type: "string",
      description: "전체적인 총평과 다음에 써보면 좋을 점 (한국어, 격려하는 어조)",
    },
  },
  required: ["praise", "spellingIssues", "sentenceTips", "overallComment"],
  additionalProperties: false,
};

feedbackRouter.post("/:writingId/feedback", async (req, res) => {
  const writing = db
    .prepare("SELECT * FROM writings WHERE id = ?")
    .get(req.params.writingId) as WritingRow | undefined;

  if (!writing) return res.status(404).json({ error: "글을 찾을 수 없어요." });
  if (!writing.content.trim()) {
    return res.status(400).json({ error: "글 내용이 비어 있어요." });
  }

  const student = db
    .prepare("SELECT grade FROM writings JOIN students ON students.id = writings.student_id WHERE writings.id = ?")
    .get(writing.id) as StudentRow | undefined;

  try {
    const response = await anthropic.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 2000,
      system:
        "너는 초등학생의 글쓰기를 도와주는 다정하고 격려하는 선생님이야. " +
        `학생은 ${student?.grade ?? "?"}학년이야. ` +
        "맞춤법과 띄어쓰기 오류를 찾아서 쉬운 말로 설명하고, 잘 쓴 부분은 구체적으로 칭찬해줘. " +
        "비판적이거나 냉정한 표현은 쓰지 말고, 항상 아이의 눈높이에 맞는 쉬운 한국어로 답해줘.",
      messages: [
        {
          role: "user",
          content:
            `주제: ${writing.topic_title ?? "(자유 주제)"}\n` +
            `제목: ${writing.title || "(제목 없음)"}\n\n` +
            `글 내용:\n${writing.content}`,
        },
      ],
      output_config: {
        format: { type: "json_schema", schema: FEEDBACK_SCHEMA },
      },
    });

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      throw new Error("AI 응답에서 텍스트를 찾을 수 없어요.");
    }
    const parsed = JSON.parse(textBlock.text) as {
      praise: string;
      spellingIssues: { original: string; suggestion: string; reason: string }[];
      sentenceTips: string[];
      overallComment: string;
    };

    const result = db
      .prepare(
        `INSERT INTO feedback (writing_id, praise, spelling_issues, sentence_tips, overall_comment)
         VALUES (?, ?, ?, ?, ?)`
      )
      .run(
        writing.id,
        parsed.praise,
        JSON.stringify(parsed.spellingIssues),
        JSON.stringify(parsed.sentenceTips),
        parsed.overallComment
      );

    const feedback = db
      .prepare("SELECT * FROM feedback WHERE id = ?")
      .get(result.lastInsertRowid);

    res.status(201).json(feedback);
  } catch (err) {
    console.error("AI feedback error:", err);
    res.status(502).json({ error: "AI 피드백을 만드는 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요." });
  }
});
