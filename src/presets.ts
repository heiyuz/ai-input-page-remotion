import { z } from "zod";

export const aiPresetSchema = z.enum([
  "claude",
  "chatgpt",
  "gemini",
  "deepseek",
]);

export type AiPresetId = z.infer<typeof aiPresetSchema>;

export interface AiThemePreset {
  id: AiPresetId;
  displayName: string;
  modelName: string;
  heading: string;
  backgroundColor: string;
  accentColor: string;
  accentGlowRgb: string;
  headingColor: string;
}

export const AI_PRESETS: Record<AiPresetId, AiThemePreset> = {
  claude: {
    id: "claude",
    displayName: "Claude",
    modelName: "Claude Sonnet 4.5",
    heading: "How can I help you today?",
    backgroundColor: "#291f19",
    accentColor: "#d47958",
    accentGlowRgb: "218, 129, 86",
    headingColor: "#fffdfb",
  },
  chatgpt: {
    id: "chatgpt",
    displayName: "ChatGPT",
    modelName: "GPT-5 Thinking",
    heading: "What can I help with?",
    backgroundColor: "#1a1c1e",
    accentColor: "#10a37f",
    accentGlowRgb: "16, 163, 127",
    headingColor: "#f8fafc",
  },
  gemini: {
    id: "gemini",
    displayName: "Gemini",
    modelName: "Gemini 2.5 Pro",
    heading: "Hello, how can I help today?",
    backgroundColor: "#181b26",
    accentColor: "#4f86f7",
    accentGlowRgb: "79, 134, 247",
    headingColor: "#f8faff",
  },
  deepseek: {
    id: "deepseek",
    displayName: "DeepSeek",
    modelName: "DeepSeek R1",
    heading: "Hi, I'm DeepSeek.",
    backgroundColor: "#161b28",
    accentColor: "#4d6bfe",
    accentGlowRgb: "77, 107, 254",
    headingColor: "#f8faff",
  },
};

export const aiInputPageSchema = z.object({
  aiPreset: aiPresetSchema.default("claude"),
  heading: z.string().optional(),
  modelName: z.string().optional(),
  promptText: z
    .string()
    .default("Let's design an interface for a new AI workbench"),
  accentColor: z.string().optional(),
  backgroundColor: z.string().optional(),
});

export type AiInputPageProps = z.infer<typeof aiInputPageSchema>;

export const DEFAULT_AI_INPUT_PROPS: AiInputPageProps = {
  aiPreset: "claude",
  promptText: "Let's design an interface for a new AI workbench",
};
