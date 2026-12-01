# AI Input Page (Remotion)

A pixel-accurate [Remotion](https://www.remotion.dev/) recreation of an AI chat input page motion clip (`1920×1080`, `30 fps`, `6 s` / `180 frames`), featuring switchable AI presets (**Claude**, **ChatGPT**, **Gemini**, **DeepSeek**) and customizable props.

## Animation Breakdown

- **0.00s – 0.73s (f0–f21)**: Clean dark warm backdrop (`#291f19`), centered heading with brand sparkle icon, floating white prompt card with soft warm glow, blinking text caret.
- **0.73s – 2.83s (f22–f85)**: Smooth character-by-character typing of the prompt (`"Let's design an interface for a new AI workbench"`).
- **2.60s – 3.70s (f78–f111)**: Pointer cursor fades in from bottom-right, glides smoothly onto the circular send button, presses with a subtle click bounce, and fades out.
- **3.67s – 4.03s (f110–f121)**: Prompt text smoothly slides up and fades out, the model selector pill fades out, and three staggered coral status dots appear beside the send button.
- **4.03s – 6.00s (f121–f179)**: Settled post-submission state.

## Switchable AI Presets

You can switch AI themes via Remotion Studio props or CLI `--props`:

- `claude` (default): `Claude Sonnet 4.5`, warm espresso backdrop `#291f19`, terracotta accent `#d47958`
- `chatgpt`: `GPT-5 Thinking`, dark neutral backdrop `#1a1c1e`, emerald accent `#10a37f`
- `gemini`: `Gemini 2.5 Pro`, deep navy backdrop `#181b26`, blue accent `#4f86f7`
- `deepseek`: `DeepSeek R1`, indigo slate backdrop `#161b28`, royal blue accent `#4d6bfe`

You can also override `heading`, `modelName`, `promptText`, `accentColor`, and `backgroundColor`.

## Getting Started

```bash
npm install
```

### Preview in Remotion Studio

```bash
npm run dev
```

### Render Default Video (Claude Preset)

```bash
npm run render
```

### Render with Another AI Preset

```bash
npx remotion render AiInputPage out/ai-input-page-gemini.mp4 --props='{"aiPreset":"gemini"}'
npx remotion render AiInputPage-ChatGPT out/ai-input-page-chatgpt.mp4
npx remotion render AiInputPage-DeepSeek out/ai-input-page-deepseek.mp4
```

### Typecheck

```bash
npm run typecheck
```
