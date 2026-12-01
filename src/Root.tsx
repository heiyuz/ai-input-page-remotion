import React from "react";
import { Composition } from "remotion";
import { AiInputPage } from "./AiInputPage";
import { aiInputPageSchema, DEFAULT_AI_INPUT_PROPS } from "./presets";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AiInputPage"
        component={AiInputPage}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        schema={aiInputPageSchema}
        defaultProps={DEFAULT_AI_INPUT_PROPS}
      />
      <Composition
        id="AiInputPage-ChatGPT"
        component={AiInputPage}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        schema={aiInputPageSchema}
        defaultProps={{
          aiPreset: "chatgpt",
          promptText: "Let's design an interface for a new AI workbench",
        }}
      />
      <Composition
        id="AiInputPage-Gemini"
        component={AiInputPage}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        schema={aiInputPageSchema}
        defaultProps={{
          aiPreset: "gemini",
          promptText: "Let's design an interface for a new AI workbench",
        }}
      />
      <Composition
        id="AiInputPage-DeepSeek"
        component={AiInputPage}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        schema={aiInputPageSchema}
        defaultProps={{
          aiPreset: "deepseek",
          promptText: "Let's design an interface for a new AI workbench",
        }}
      />
    </>
  );
};
