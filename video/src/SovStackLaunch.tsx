import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FONT_SANS =
  "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const FONT_MONO =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const SovStackMark: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} style={{ display: "block", flexShrink: 0 }}>
    <defs>
      <linearGradient id="ssBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#18181B" />
        <stop offset="100%" stopColor="#09090B" />
      </linearGradient>
      <linearGradient id="ssTopPlate" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#6EE7B7" />
        <stop offset="55%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
    </defs>
    <rect
      x="2"
      y="2"
      width="60"
      height="60"
      rx="14"
      fill="url(#ssBgGrad)"
      stroke="#27272A"
      strokeWidth="1.5"
    />
    <path
      d="M17 39.5 L32 47.5 L47 39.5"
      fill="none"
      stroke="#047857"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17 31.5 L32 39.5 L47 31.5"
      fill="none"
      stroke="#10B981"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 16 L47 24 L32 32 L17 24 Z"
      fill="url(#ssTopPlate)"
      stroke="url(#ssTopPlate)"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M19 23.6 L32 16.8 L45 23.6"
      fill="none"
      stroke="#ECFDF5"
      strokeWidth="1.1"
      strokeLinecap="round"
      opacity="0.65"
    />
    <path
      d="M32 20.2 L37.8 23.3 L32 26.4 L26.2 23.3 Z"
      fill="#064E3B"
      opacity="0.35"
    />
  </svg>
);

export const SovStackLaunch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stage expansion from hook (frames 46 -> 74)
  const stageExpand = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 20, stiffness: 90, mass: 0.9 },
  });

  // Hook header visibility (0..62)
  const hookOpacity = interpolate(frame, [0, 12, 46, 62], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hookY = interpolate(frame, [0, 14, 46, 64], [18, 0, 0, -70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Persistent browser viewport frame geometry
  const frameWidth = interpolate(stageExpand, [0, 1], [1420, 1648]);
  const viewportHeight = Math.round((frameWidth * 9) / 16);
  const chromeHeight = 40;
  const frameTop = interpolate(stageExpand, [0, 1], [248, 78]);

  // Browser stage exit before exported PNG card enters (one block per spot)
  const browserOpacity = interpolate(frame, [0, 14, 444, 453], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const browserScale = interpolate(frame, [444, 453], [1, 0.97], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Exported PNG card stage (frames 455 -> 504)
  const cardEnter = spring({
    frame: Math.max(0, frame - 455),
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });
  const cardOpacity = interpolate(frame, [454, 462, 493, 503], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardScale =
    interpolate(cardEnter, [0, 1], [0.95, 1]) *
    interpolate(frame, [493, 503], [1, 0.97], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Active beat label (compact grounded text beside stage edge, <= 5 words)
  let beatLabel = "";
  let beatOpacity = 0;
  if (frame >= 70 && frame < 252) {
    beatLabel = "24 categories · 216 services";
    beatOpacity = interpolate(frame, [70, 82, 240, 250], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 254 && frame < 372) {
    beatLabel = "10 corporate dossiers";
    beatOpacity = interpolate(frame, [254, 266, 360, 370], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 374 && frame < 504) {
    beatLabel = "Zero telemetry · Local PNG";
    beatOpacity = interpolate(frame, [374, 386, 493, 503], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // Browser URL updates with view
  const addressUrl =
    frame >= 265 && frame < 375
      ? "abdullahon2006.github.io/sovstack/#/dossiers"
      : "abdullahon2006.github.io/sovstack";

  // End card (frames 508 -> 600, arrives strictly after previous block leaves)
  const endSpring = spring({
    frame: Math.max(0, frame - 508),
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.85 },
  });
  const endOpacity = interpolate(frame, [508, 520], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const endY = interpolate(endSpring, [0, 1], [28, 0]);

  // Subtle ambient glow shift across the 20s timeline
  const glowX = interpolate(frame, [0, 300, 600], [50, 56, 50]);
  const glowOpacity = interpolate(frame, [0, 300, 520, 600], [0.28, 0.22, 0.36, 0.32]);

  // Subtle terminal caret blink on end card (alive motion during hold)
  const caretOpacity = frame >= 520 ? (Math.floor((frame - 520) / 14) % 2 === 0 ? 1 : 0.15) : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090b",
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Subtle SovStack Emerald Radial Glow (from public/og-image.svg) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 68% 54% at ${glowX}% 22%, rgba(20, 83, 45, ${glowOpacity}), rgba(9, 9, 11, 0) 75%)`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle Precision Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      {/* BEAT 1 HOOK HEADER (0.0s - 2.1s) */}
      {hookOpacity > 0.005 && (
        <div
          style={{
            position: "absolute",
            top: 56,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            opacity: hookOpacity,
            transform: `translateY(${hookY}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <SovStackMark size={68} />
            <span
              style={{
                fontSize: 66,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                lineHeight: 1,
              }}
            >
              SovStack
            </span>
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: "#a1a1aa",
              letterSpacing: "-0.01em",
            }}
          >
            Open-source digital sovereignty stack builder
          </div>
        </div>
      )}

      {/* INLINE BEAT LABEL BESIDE STAGE TOP EDGE */}
      {beatLabel && beatOpacity > 0.005 && (
        <div
          style={{
            position: "absolute",
            top: 22,
            left: 136,
            right: 136,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            opacity: beatOpacity,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 20px",
              borderRadius: 999,
              backgroundColor: "rgba(20, 83, 45, 0.45)",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              color: "#d1fae5",
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "-0.01em",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: "#10b981",
                display: "inline-block",
              }}
            />
            {beatLabel}
          </div>
        </div>
      )}

      {/* PERSISTENT LIVE BROWSER STAGE (Frames 0 - 453) */}
      {browserOpacity > 0.005 && (
        <div
          style={{
            position: "absolute",
            top: frameTop,
            left: (1920 - frameWidth) / 2,
            width: frameWidth,
            height: viewportHeight + chromeHeight,
            borderRadius: 18,
            overflow: "hidden",
            backgroundColor: "#09090b",
            border: "1.5px solid #27272a",
            boxShadow:
              "0 30px 90px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255,255,255,0.04)",
            opacity: browserOpacity,
            transform: `scale(${browserScale})`,
            transformOrigin: "center center",
          }}
        >
          {/* Minimal Browser Bar */}
          <div
            style={{
              height: chromeHeight,
              backgroundColor: "#12141c",
              borderBottom: "1px solid #27272a",
              display: "flex",
              alignItems: "center",
              padding: "0 18px",
              gap: 8,
            }}
          >
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#3f3f46" }} />
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#3f3f46" }} />
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#3f3f46" }} />
            <div
              style={{
                margin: "0 auto",
                padding: "4px 20px",
                borderRadius: 8,
                backgroundColor: "#09090b",
                border: "1px solid #27272a",
                fontFamily: FONT_MONO,
                fontSize: 14,
                color: "#a1a1aa",
              }}
            >
              {addressUrl}
            </div>
            <div style={{ width: 49 }} />
          </div>

          {/* Live App Video Layer */}
          <div
            style={{
              position: "relative",
              width: frameWidth,
              height: viewportHeight,
              backgroundColor: "#09090b",
              overflow: "hidden",
            }}
          >
            {/* Seamless preview frame during hook (0..75) */}
            <Sequence from={0} durationInFrames={76}>
              <Img
                src={staticFile("hook-preview.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Sequence>

            {/* Beat 2: Builder & Score live recording (75..255) */}
            <Sequence from={75} durationInFrames={180}>
              <OffthreadVideo
                src={staticFile("clip-builder.mp4")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Sequence>

            {/* Beat 3: Big Tech Dossiers live recording (255..375) */}
            <Sequence from={255} durationInFrames={120}>
              <OffthreadVideo
                src={staticFile("clip-dossiers.mp4")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Sequence>

            {/* Beat 4a: Card Export Studio modal live recording (375..454) */}
            <Sequence from={375} durationInFrames={80}>
              <OffthreadVideo
                src={staticFile("clip-export.mp4")}
                playbackRate={1.45}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Sequence>
          </div>
        </div>
      )}

      {/* BEAT 4b: REAL EXPORTED 16:9 CANVAS PNG CARD (Frames 455 - 503) */}
      {cardOpacity > 0.005 && (
        <div
          style={{
            position: "absolute",
            top: 90,
            left: 136,
            width: 1648,
            height: 927,
            borderRadius: 20,
            overflow: "hidden",
            border: "1.5px solid rgba(16, 185, 129, 0.45)",
            boxShadow:
              "0 34px 100px rgba(0, 0, 0, 0.78), 0 0 60px rgba(16, 185, 129, 0.14)",
            opacity: cardOpacity,
            transform: `scale(${cardScale})`,
            transformOrigin: "center center",
          }}
        >
          <Img
            src={staticFile("exported-card-emerald-16x9.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}

      {/* BEAT 5: END CARD (Frames 508 - 600, Name + AI Agent Prompt Card + Repo URL) */}
      {endOpacity > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
            opacity: endOpacity,
            transform: `translateY(${endY}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <SovStackMark size={84} />
            <span
              style={{
                fontSize: 84,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                color: "#ffffff",
                lineHeight: 1,
              }}
            >
              SovStack
            </span>
          </div>

          {/* Ready-to-Copy AI Agent Setup Prompt Card */}
          <div
            style={{
              width: 1380,
              borderRadius: 20,
              overflow: "hidden",
              backgroundColor: "#0e1017",
              border: "1.5px solid #27272a",
              boxShadow:
                "0 28px 80px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255,255,255,0.03)",
            }}
          >
            {/* Card Header with Active AI Agent Tab, Muted Siblings, and Copy Pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 26px",
                backgroundColor: "#12141d",
                borderBottom: "1px solid #27272a",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: "rgba(16, 185, 129, 0.14)",
                    border: "1px solid rgba(16, 185, 129, 0.55)",
                    color: "#ecfdf5",
                    fontSize: 22,
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: "#10b981",
                      display: "inline-block",
                    }}
                  />
                  <span>AI agent</span>
                </div>
                <span
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    color: "#71717a",
                    fontSize: 22,
                    fontWeight: 500,
                    fontFamily: FONT_MONO,
                  }}
                >
                  pnpm
                </span>
                <span
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    color: "#71717a",
                    fontSize: 22,
                    fontWeight: 500,
                    fontFamily: FONT_MONO,
                  }}
                >
                  git
                </span>
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "8px 18px",
                  borderRadius: 10,
                  backgroundColor: "#18181b",
                  border: "1px solid #3f3f46",
                  color: "#e4e4e7",
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#a1a1aa"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>Copy</span>
              </div>
            </div>

            {/* Prompt Body */}
            <div
              style={{
                padding: "36px 44px",
                fontFamily: FONT_MONO,
                fontSize: 33,
                lineHeight: 1.55,
                fontWeight: 500,
                color: "#f4f4f5",
              }}
            >
              <div style={{ whiteSpace: "nowrap" }}>
                <span style={{ color: "#10b981", fontWeight: 700 }}>&gt; </span>
                <span>Read </span>
                <span style={{ color: "#34d399" }}>
                  https://abdullahon2006.github.io/sovstack/llms.txt
                </span>
              </div>
              <div
                style={{
                  paddingLeft: 40,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span>and set up SovStack.</span>
                <span
                  style={{
                    display: "inline-block",
                    width: 12,
                    height: 34,
                    borderRadius: 2,
                    backgroundColor: "#10b981",
                    opacity: caretOpacity,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Repo URL */}
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 500,
              color: "#a1a1aa",
            }}
          >
            github.com/Abdullahon2006/sovstack
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
