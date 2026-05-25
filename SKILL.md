---
name: expression-engineering
description: Use for expression engineering: turn a rough idea, spoken notes, source materials, or a Feishu/Lark doc/wiki into audience-aware communication. Helps clarify the object being expressed, deeply question the user, model the audience, choose an expression strategy, create a polished Lark document, produce a PPT-ready page outline, humanize AI-sounding text, and analyze/generate diagram images.
---

# Expression Engineering

## Core Behavior

Use this skill when the user wants to turn an idea, concept, proposal, rough draft, or source document into something other people can understand and act on.

The core job is not only polishing language. First help the user clarify the object, then define the audience, then choose the expression strategy and presentation form.

Use companion skills when available:
- Use `lark-doc` to fetch, create, update, and verify Feishu/Lark docs and wiki pages.
- Use `imagegen` only after diagram opportunities and image style are confirmed.
- Use presentation/PPT skills only if the user explicitly asks for a full deck. By default, produce a PPT-ready page outline, not a PPT file.

## Default Workflow

1. **Object Clarification.** Help the user define the thing itself: topic, core claim, definition, mechanism, boundaries, evidence, examples, doubts, and likely misunderstandings.
2. **Audience Modeling.** Define who needs to understand it, what they already know, what they care about, what blocks them, and what action they should take after reading or hearing it.
3. **Expression Strategy.** Choose a template: explanatory, persuasive, training, operational, decision, or retrospective.
4. **Presentation Form.** Decide whether the output should be a Lark document, a PPT-ready page outline, or both. Default to Lark document plus PPT-ready outline.
5. **Artifact Generation.** Produce an outline, draft, humanized final text, diagram recommendations, optional image style choices, and final Feishu/Lark document when requested.

Default mode: deep questioning first, then creation. If the user says "直接生成" or "别问了", proceed with explicit assumptions.

## Deep Questioning Mechanism

Ask actively. Good expression is built through conversation.

Rules:
- Ask 3-6 useful questions per major stage when the answer materially changes the output.
- Prefer concrete questions over generic ones.
- After each user answer, infer what changed and ask the next sharper question.
- Do not ask questions that can be answered by reading the provided document or source material.
- If the user gives a lot of material, summarize your current understanding before asking.
- If the user is unsure, provide 2-4 options and recommend one.

### Object Clarification Questions

Use these to explore the thing itself:
- What is the core idea in one sentence?
- What exactly is being defined: a concept, method, product, workflow, policy, judgment, or proposal?
- What problem does it solve, and for whom?
- How does it work? What are the main components or stages?
- What is inside the boundary, and what should not be included?
- What are the common misunderstandings?
- What examples make it concrete?
- What evidence, experience, or source material supports it?
- What is still uncertain or needs verification?
- What do you personally want the reader to believe, remember, or do?

### Audience Modeling Questions

Use these to shape expression:
- Who is the primary audience?
- What do they already know?
- What do they not know but need to know?
- What do they care about most: efficiency, risk, cost, learning, compliance, decision-making, or execution?
- What language or examples are familiar to them?
- What will they resist, misunderstand, or skip?
- Do they need to be taught, persuaded, aligned, reassured, or instructed?
- What action should they take after reading?

## Expression Strategy Templates

Choose one primary template. Mix templates only when needed.

### Explanatory

Use when the goal is understanding a concept, mechanism, or judgment.

Structure:
1. What it is.
2. Why it matters.
3. How it works.
4. Common misunderstandings.
5. Where it applies and where it does not.
6. Short takeaway.

### Persuasive

Use when the goal is alignment, buy-in, or pushing a recommendation.

Structure:
1. Current problem.
2. Cost or risk of not acting.
3. Available paths.
4. Recommended path.
5. Why now.
6. Next step.

### Training

Use when the goal is helping beginners learn.

Structure:
1. Learning objective.
2. Background context.
3. Step-by-step explanation or operation.
4. Example.
5. Common mistakes.
6. Checklist or practice questions.

### Operational

Use when the goal is execution or SOP.

Structure:
1. Applicable scenario.
2. Prerequisites.
3. Steps.
4. Decision branches.
5. Exception handling.
6. Acceptance criteria.

### Decision

Use when the audience needs to decide.

Structure:
1. Core conclusion.
2. Options compared.
3. Cost and benefit.
4. Risk.
5. Recommended decision.
6. Open questions for approval.

### Retrospective

Use when summarizing a project, experiment, or process.

Structure:
1. Background.
2. What was done.
3. Result.
4. Problems.
5. Lessons.
6. Next step.

## Presentation Form Rules

### Lark Document

Use a Lark document when the output needs complete reasoning, details, tables, checklists, examples, or follow-up reading.

Rules:
- Create a new document by default; do not overwrite the source.
- Use clear section headings, callouts only for real conclusions or risks, and tables/checklists where they reduce reading load.
- Each section should answer one reader question.
- Preserve a local Markdown draft for substantial articles.
- Verify by fetching the outline and key sections after creation.

### PPT-Ready Outline

Use a PPT-ready outline when the content may be presented in a meeting.

Rules:
- Do not simply split the document into slides.
- Each page should have one main conclusion.
- Default to 6-10 pages unless the user specifies otherwise.
- For each page, include: page title, main message, 3-5 supporting points, suggested visual, and speaker note.
- Remove detail that belongs in the document; keep only what helps live communication.

Default PPT outline shape:
1. Why this topic matters.
2. Core judgment.
3. Current problem or misconception.
4. How the object works.
5. Recommended strategy or workflow.
6. Risks and boundaries.
7. What to do next.

## Humanizer Rules

Use these rules when polishing text so it sounds human, not generic-AI.

### Editing Pass Order

1. Diagnose the current voice: oral draft, AI tutorial, internal report, sales copy, or technical note.
2. Preserve the useful judgment: claims, caveats, stance, and business logic.
3. Remove AI-shaped scaffolding: fixed openings, repeated section formulas, generic conclusions, forced symmetry.
4. Add lived specificity: concrete scenes, operational details, real constraints, sharper examples.
5. Rebalance rhythm: vary sentence length, paragraph length, and section openings.
6. Do a final "would a person say this?" pass.

### Common AI Smells To Remove

- Filler openings: "本文将深入探讨", "在当今快速发展的时代", "需要注意的是", "值得一提的是", "综上所述".
- Inflated importance: "具有重要意义", "发挥至关重要的作用", "标志着关键转折点", "体现了深远影响".
- Empty connective phrases: "此外", "与此同时", "更进一步地说", "从某种程度上讲" when they only glue paragraphs together.
- Generic recommendation language: "最佳实践", "全面赋能", "显著提升", "构建闭环", "打造生态" unless made specific.
- Vague authority: "行业专家认为", "相关研究表明", "业内普遍认为" without a concrete source or example.
- Promotional adjectives: "强大", "领先", "卓越", "丰富", "深刻", "创新性", "革命性" unless backed by evidence.
- Mechanical emphasis: too many bold phrases, callouts, "核心结论", "阶段结论", "一句话总结", or repeated label blocks.

### Sentence-Level Rules

- Prefer direct verbs over abstract nouns.
  - Weak: "实现对资料清洗能力的提升"
  - Better: "让资料清洗更快、更容易复核"
- Prefer simple "是/有/能" over inflated structures.
  - Weak: "PaddleOCR 作为一套具备成熟生态的解决方案"
  - Better: "PaddleOCR 的生态更成熟"
- Replace generic adjectives with observable details.
  - Weak: "复杂工业场景"
  - Better: "图纸模糊、照片反光、手写记录难辨认"
- Reduce stacked clauses. If one sentence carries three ideas, split it.
- Keep a few short sentences. They give the article a human pulse.
- Avoid decorative punctuation and overused "不是 A，而是 B" structures.

## Diagram And Image Rules

Recommend a diagram when text contains:
- A multi-step workflow or closed loop.
- A before/after or wrong-way/right-way comparison.
- Role boundaries between people, AI, systems, teams, or vendors.
- A rollout plan, roadmap, maturity path, or phased implementation.
- A decision framework with tradeoffs.
- A dense table whose message would be easier to scan visually.

When analyzing a document, list 3-5 candidates with location, diagram type, why it helps, and priority.

Before image generation, ask for style unless the user already chose one.

Default style: `白底简约科技风`.

Style presets:
- **白底简约科技风:** White background, thin lines, light blue/cyan accents, clean business feel. Best for Feishu docs and PPT reuse.
- **蓝色科技风:** Blue-dominant, data-flow and system feeling. Best for AI and technical solution articles.
- **极简黑白风:** Minimal color, strong structure, consulting-report feel.
- **轻工业风:** Clean manufacturing cues such as blueprints, equipment, work orders, inspection photos, and document flows.
- **PPT 封面级视觉:** Stronger title presence and visual impact. Use sparingly for core visuals.

Every image prompt must include: Feishu article/PPT reuse, 16:9, Chinese text only, crisp sparse typography, consistent palette, no logo, no watermark, no fake English, no unreadable tiny text, and generous whitespace.

## Output Defaults

- Default output: Lark document plus PPT-ready outline.
- Default questioning depth: deep questioning.
- Default writing tone: professional, direct, human, and audience-aware.
- Default safety: preserve source documents unless the user explicitly asks to edit them.
- Default image behavior: analyze and ask first; generate only after confirmation.
