import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  AiBrandIcon,
  GlobeIcon,
  PlusIcon,
  PointerCursor,
  SendArrowIcon,
  SlidersIcon,
} from "./components/Icons";
import { AI_PRESETS, type AiInputPageProps } from "./presets";

const FONT_FAMILY =
  '"Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';

// Reference timeline (30fps, 180 frames = 6.00s):
// f0..f21   : Empty input box with blinking caret (on f0..13, off f14..21)
// f22..f85  : Typing prompt text (48 chars over 64 frames)
// f78..f84  : Mouse cursor fades in at bottom-right (1845, 921)
// f88..f103 : Mouse cursor glides smoothly onto send button (1578, 570)
// f104..f106: Click press animation on cursor + send button
// f107..f111: Mouse cursor fades out
// f110..f121: Prompt slides up & fades out, model pill fades out, 3 loading dots fade in
// f121..f179: Clean settled sending state with subtle 3-dot indicator

export const AiInputPage: React.FC<AiInputPageProps> = ({
  aiPreset = "claude",
  heading,
  modelName,
  promptText = "Let's design an interface for a new AI workbench",
  accentColor,
  backgroundColor,
}) => {
  const frame = useCurrentFrame();
  const preset = AI_PRESETS[aiPreset] ?? AI_PRESETS.claude;

  const resolvedHeading = heading ?? preset.heading;
  const resolvedModelName = modelName ?? preset.modelName;
  const resolvedAccent = accentColor ?? preset.accentColor;
  const resolvedBg = backgroundColor ?? preset.backgroundColor;

  // 1. Typing progress (f22 -> f85)
  const typingStart = 22;
  const typingEnd = 85;
  const totalChars = promptText.length;
  const typedCount =
    frame < typingStart
      ? 0
      : frame >= typingEnd
        ? totalChars
        : Math.min(
            totalChars,
            Math.floor(
              interpolate(frame, [typingStart, typingEnd], [1, totalChars], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            )
          );
  const visibleText = promptText.slice(0, typedCount);

  // 2. Caret visibility:
  // Visible f0..13, hidden f14..21, visible while typing f22..86, hidden once cursor moves
  const caretVisible =
    frame <= 13 || (frame >= 22 && frame <= 86);

  // 3. Mouse cursor entrance, motion, click & exit
  const cursorOpacity = interpolate(
    frame,
    [77, 83, 107, 111],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const cursorMoveProgress = interpolate(frame, [88, 103], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.42, 0, 0.2, 1),
  });

  const cursorTipX = interpolate(cursorMoveProgress, [0, 1], [1845, 1580]);
  const cursorTipY = interpolate(cursorMoveProgress, [0, 1], [921, 568]);

  const cursorClickScale = interpolate(
    frame,
    [104, 105.5, 107],
    [1, 0.88, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // 4. Send button click pulse (f104..f110)
  const sendBtnScale = interpolate(
    frame,
    [104, 105.5, 108, 110],
    [1, 0.9, 1.04, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // 5. Post-click prompt fade-out & slide-up (f110..f121)
  const submitProgress = interpolate(frame, [110, 121], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const promptOpacity = 1 - submitProgress;
  const promptTranslateY = interpolate(submitProgress, [0, 1], [0, -22]);

  // Model selector pill fades out in sync (f110..f121)
  const pillOpacity = 1 - submitProgress;

  // 6. Loading dots fade-in (f110..f120) with staggered opacities matching reference
  const dotsAppear = interpolate(frame, [110, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Reference settles into a soft staggered 3-dot coral fade-in (dot1 strongest, dot2 softest, dot3 medium)
  const dotOpacities = [
    dotsAppear * 0.62,
    dotsAppear * 0.28,
    dotsAppear * 0.44,
  ];

  // Subtle glow boost on submit
  const glowBoost = interpolate(frame, [105, 114], [0, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: resolvedBg,
        fontFamily: FONT_FAMILY,
        userSelect: "none",
        overflow: "hidden",
      }}
    >
      {/* Heading row: AI Brand Icon + Greeting */}
      <div
        style={{
          position: "absolute",
          top: 229,
          left: 0,
          width: 1920,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "translateY(4px)",
          }}
        >
          <AiBrandIcon preset={aiPreset} color={resolvedAccent} size={26} />
        </div>
        <div
          style={{
            color: preset.headingColor,
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: "-0.015em",
            lineHeight: 1.15,
          }}
        >
          {resolvedHeading}
        </div>
      </div>

      {/* Main White Input Card (1350 x 234 at x=285, y=383) */}
      <div
        style={{
          position: "absolute",
          left: 285,
          top: 383,
          width: 1350,
          height: 234,
          backgroundColor: "#ffffff",
          borderRadius: 24,
          boxShadow: `0 12px 48px rgba(${preset.accentGlowRgb}, ${0.22 + glowBoost}), 0 4px 20px rgba(${preset.accentGlowRgb}, ${0.14 + glowBoost * 0.5})`,
          boxSizing: "border-box",
          padding: "28px 24px 18px 24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Prompt text area */}
        <div
          style={{
            paddingLeft: 8,
            paddingTop: 2,
            minHeight: 40,
            display: "flex",
            alignItems: "center",
            opacity: promptOpacity,
            transform: `translateY(${promptTranslateY}px)`,
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#111111",
              letterSpacing: "-0.012em",
              lineHeight: 1.25,
              whiteSpace: "pre",
            }}
          >
            {visibleText}
          </span>
          {caretVisible && frame < 110 && (
            <span
              style={{
                display: "inline-block",
                width: 2.5,
                height: 31,
                backgroundColor: "#333333",
                marginLeft: visibleText.length > 0 ? 5 : 2,
                borderRadius: 1,
              }}
            />
          )}
        </div>

        {/* Bottom toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 44,
          }}
        >
          {/* Bottom-left controls */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {[
              { key: "plus", icon: <PlusIcon /> },
              { key: "sliders", icon: <SlidersIcon /> },
              { key: "globe", icon: <GlobeIcon /> },
            ].map((btn) => (
              <div
                key={btn.key}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 9999,
                  border: "1.5px solid #e0e0e0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                }}
              >
                {btn.icon}
              </div>
            ))}

            {/* Switchable AI Model Selector Pill */}
            <div
              style={{
                height: 44,
                minWidth: 206,
                padding: "0 18px",
                borderRadius: 9999,
                border: "1.5px solid #e0e0e0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                boxSizing: "border-box",
                opacity: pillOpacity,
              }}
            >
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "#4c4846",
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                }}
              >
                {resolvedModelName}
              </span>
              <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                <path d="M1 1.2L4 4.8L7 1.2H1Z" fill="#5a5653" />
              </svg>
            </div>
          </div>

          {/* Bottom-right loading dots + send button */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            {/* Three subtle coral dots appearing after submit */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                transform: "translateY(-8px)",
              }}
            >
              {dotOpacities.map((op, idx) => (
                <div
                  key={idx}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 9999,
                    backgroundColor: resolvedAccent,
                    opacity: op,
                  }}
                />
              ))}
            </div>

            {/* Circular Send Button */}
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 9999,
                backgroundColor: resolvedAccent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${sendBtnScale})`,
                boxShadow:
                  frame >= 104 && frame <= 112
                    ? `0 0 0 5px rgba(${preset.accentGlowRgb}, 0.22)`
                    : "none",
              }}
            >
              <SendArrowIcon />
            </div>
          </div>
        </div>
      </div>

      {/* Animated Mouse Cursor */}
      {cursorOpacity > 0.001 && (
        <div
          style={{
            position: "absolute",
            left: cursorTipX - 8,
            top: cursorTipY - 6,
            opacity: cursorOpacity,
            pointerEvents: "none",
          }}
        >
          <PointerCursor scale={cursorClickScale} />
        </div>
      )}
    </AbsoluteFill>
  );
};
