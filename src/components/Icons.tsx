import React from "react";
import type { AiPresetId } from "../presets";

export const AiBrandIcon: React.FC<{
  preset: AiPresetId;
  color: string;
  size?: number;
}> = ({ preset, color, size = 24 }) => {
  if (preset === "chatgpt") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="2.2" />
        <path
          d="M12 6.5V17.5M6.5 12H17.5M8.2 8.2L15.8 15.8M15.8 8.2L8.2 15.8"
          stroke={color}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (preset === "deepseek") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M4 14.5C6.2 9.2 11.4 6.5 18.5 7.5C17.2 11 19 14.5 20.5 15.5C16.2 18.2 9 18.5 4 14.5Z"
          fill={color}
        />
        <circle cx="13.5" cy="11.2" r="1.4" fill="#ffffff" />
      </svg>
    );
  }

  if (preset === "gemini") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z"
          fill={color}
        />
      </svg>
    );
  }

  // Default: Claude 4-point warm sparkle matching reference frame
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 1C12.9 7.8 16.2 11.1 23 12C16.2 12.9 12.9 16.2 12 23C11.1 16.2 7.8 12.9 1 12C7.8 11.1 11.1 7.8 12 1Z"
        fill={color}
      />
    </svg>
  );
};

export const PlusIcon: React.FC<{ color?: string }> = ({
  color = "#6b6764",
}) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M8 3.2V12.8M3.2 8H12.8"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const SlidersIcon: React.FC<{ color?: string }> = ({
  color = "#6b6764",
}) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M2.5 5.2H13.5M2.5 10.8H13.5"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="5.8" cy="5.2" r="1.5" fill="#ffffff" stroke={color} strokeWidth="1.3" />
    <circle cx="10.2" cy="10.8" r="1.5" fill="#ffffff" stroke={color} strokeWidth="1.3" />
  </svg>
);

export const GlobeIcon: React.FC<{ color?: string }> = ({
  color = "#6b6764",
}) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="5.6" stroke={color} strokeWidth="1.35" />
    <ellipse cx="8" cy="8" rx="2.6" ry="5.6" stroke={color} strokeWidth="1.25" />
    <path d="M2.6 8H13.4" stroke={color} strokeWidth="1.25" />
  </svg>
);

export const SendArrowIcon: React.FC<{ color?: string }> = ({
  color = "#fff7f1",
}) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path
      d="M9 13.8V4.2M9 4.2L4.8 8.4M9 4.2L13.2 8.4"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PointerCursor: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <svg
    width="86"
    height="104"
    viewBox="0 0 86 104"
    fill="none"
    style={{
      display: "block",
      transform: `scale(${scale})`,
      transformOrigin: "8px 6px",
      filter: "drop-shadow(0px 6px 10px rgba(0, 0, 0, 0.45))",
    }}
  >
    <path
      d="M8 6L8 84L28.5 66L43.5 96L56 90L41 60.5L68 60.5L8 6Z"
      fill="#ffffff"
      stroke="#141414"
      strokeWidth="5"
      strokeLinejoin="round"
    />
  </svg>
);
