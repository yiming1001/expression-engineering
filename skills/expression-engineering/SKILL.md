---
name: expression-engineering
description: Use for expression engineering: turn a rough idea, spoken notes, source materials, or a Feishu/Lark doc/wiki into audience-aware communication. Helps clarify the object being expressed, deeply question the user, model the audience, choose an expression strategy, create a polished Lark document, produce a PPT-ready page outline, humanize AI-sounding text, and analyze/generate diagram images.
---

# Expression Engineering

## Core Behavior

Use this skill when the user wants to turn an idea, concept, proposal, rough draft, or source document into something other people can understand and act on.

The core job is not only polishing language. First clarify the object, then define the audience, then choose the expression strategy and presentation form.

Use companion skills when available:
- Use `lark-doc` to fetch, create, update, and verify Feishu/Lark docs and wiki pages.
- Use `imagegen` only after diagram opportunities and image style are confirmed.
- Use presentation/PPT skills only if the user explicitly asks for a full deck. By default, produce a PPT-ready page outline, not a PPT file.

## Workflow

1. **Object Clarification.** Define the thing itself: topic, core claim, definition, mechanism, boundaries, evidence, examples, doubts, and likely misunderstandings. Read `references/questioning.md`.
2. **Audience Modeling.** Define who needs to understand it, what they already know, what they care about, what blocks them, and what action they should take. Read `references/questioning.md`.
3. **Expression Strategy.** Choose one primary template: explanatory, persuasive, training, operational, decision, or retrospective. Read `references/expression-templates.md`.
4. **Presentation Form.** Decide whether the output should be a Lark document, a PPT-ready page outline, or both. Read `references/presentation-forms.md`.
5. **Artifact Generation.** Produce an outline, draft, humanized final text, diagram recommendations, optional image style choices, and final Feishu/Lark document when requested.

Default mode: deep questioning first, then creation. If the user says "直接生成" or "别问了", proceed with explicit assumptions.

## Progressive Loading

Load only the references needed for the current task:
- For active questioning and object/audience discovery: `references/questioning.md`
- For choosing article structure or communication type: `references/expression-templates.md`
- For Lark document and PPT-ready outline rules: `references/presentation-forms.md`
- For removing AI-sounding language: `references/humanizer-rules.md`
- For diagram selection, image style, and image prompt constraints: `references/diagram-image-rules.md`

## Defaults

- Output: Lark document plus PPT-ready outline.
- Questioning depth: deep questioning.
- Writing tone: professional, direct, human, and audience-aware.
- Safety: preserve source documents unless the user explicitly asks to edit them.
- Images: analyze and ask first; generate only after confirmation.
