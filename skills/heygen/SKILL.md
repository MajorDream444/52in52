# HeyGen Skill

## Source
- Repo: https://github.com/MajorDream444/heygen-com-skills.git

## Purpose
Use HeyGen as the avatar/video generation layer inside Major AI OS.

## Role in Stack
- ChatGPT writes the strategy and script.
- Codex prepares assets, repo tasks, scripts, and API glue.
- HeyGen generates avatar/video outputs.
- Remotion can package, compose, caption, and render final clips.
- GitHub stores prompts, scripts, templates, outputs, and handoff notes.

## Core Capabilities
- Generate avatar videos from scripts.
- Manage reusable script templates.
- Prepare social-video outputs for IG, TikTok, YouTube Shorts, and sales pages.
- Support launch campaigns, product demos, education clips, and AI-agent explainers.

## Required Environment
Never commit API keys.

Expected local variables:

```bash
HEYGEN_API_KEY=
HEYGEN_AVATAR_ID=
HEYGEN_VOICE_ID=
```

## Default Workflow
1. Read SYSTEM_CORE.md.
2. Read campaign or app PROJECT.md.
3. Generate script with hook, body, CTA.
4. Prepare HeyGen request payload.
5. Generate video through HeyGen API or HeyGen tooling.
6. Send output to Remotion if final composition is needed.
7. Log result in HANDOFF.md.

## Output Rules
Every video must include:
- clear hook
- useful teaching or story
- CTA
- platform target
- output format
- handoff note

## Codex Instruction
When asked to use HeyGen, inspect the local HeyGen skill repo or installed package first. Do not invent API payloads if source examples exist. Prefer adapting working examples from `MajorDream444/heygen-com-skills`.
