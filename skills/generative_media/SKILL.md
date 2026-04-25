# Generative Media Skill

## Sources
- Skills repo: https://github.com/Dream-AI-4444/Generative-Media-Skills.git
- Studio repo: https://github.com/Anil-matcha/Open-Generative-AI.git

## Purpose
Turn Major AI OS into a generative media command center for images, video, lip sync, avatar content, ads, UGC, product visuals, music/audio, and cinematic storytelling.

## Status
Parked but ready. This is part of the media arsenal layer and should not override the first money workflow unless a task clearly requires image/video generation.

## Core Stack
- `muapi-cli` for agent-native generation
- MCP server mode via `muapi mcp serve`
- Open Generative AI studio for full UI workflows
- HeyGen for avatar/persona content
- Remotion for rendering, captioning, packaging, and batch outputs
- Marketing Engine for distribution and conversion

## Capabilities
- Text-to-image
- Image-to-image
- Text-to-video
- Image-to-video
- Video extension
- Lip sync
- Background removal
- Face swap
- Upscaling
- UGC ad creation
- Product mockups
- Cinematic short scenes
- AI influencer / avatar media
- Workflow-based media pipelines

## Install
```bash
npm install -g muapi-cli
muapi auth configure
```

## MCP Mode
```bash
muapi mcp serve
```

## Useful Models / Modes
- Flux / Nano Banana / Midjourney / GPT image models for image generation
- Kling / Veo / Sora / Wan / Seedance / Hailuo for video generation
- Infinite Talk / LTX Lipsync / Wan Speech to Video for lip sync
- Cinema Studio-style controls for camera/lens/aesthetic direction

## Integration Pattern
1. ChatGPT creates strategy, script, and creative direction.
2. Codex prepares commands, scripts, repo changes, and workflow files.
3. Generative Media Skill produces raw assets.
4. HeyGen produces avatar footage where needed.
5. Remotion composes final videos with captions, layouts, and CTAs.
6. Marketing Engine converts outputs into campaign assets.
7. Memory agent logs prompts, outputs, model settings, costs, and results.

## Safety / Rights Rule
Do not generate media using a real person, celebrity, customer, athlete, artist, or brand identity unless the user confirms they have rights or permission. For UGC, use synthetic personas or licensed assets by default.

## Output Requirements
Every generation task must log:
- prompt
- model
- input assets
- output URL or file path
- cost/credits when known
- intended platform
- CTA if marketing-facing
- result quality notes

## Product Use Cases
- AI ad studio
- Shopify product mockups
- Gumroad product trailers
- Substack article-to-media machine
- UGC ad generator
- T-shirt/model/mannequin content pipeline
- Brand storytelling engine
- Short film / movie concept pipeline

## Codex Instruction
When asked to generate media, inspect local availability first:
1. Is `muapi` installed?
2. Is `MUAPI_API_KEY` configured?
3. Is Open Generative AI available locally?
4. Is the output for research, marketing, product, or final publication?

Do not run expensive generations without making the prompt, model, duration, and output purpose explicit.
