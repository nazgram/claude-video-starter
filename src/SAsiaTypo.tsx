import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

// S Asia brand tokens (see BRAND.md)
const RED = "#DB0032";
const TEAL = "#00BBB4";
const INK = "#231F20";
const WHITE = "#FFFFFF";

// ---- Poppins (official brand font, loaded from public/fonts) ----
const weights: [string, number][] = [
  ["Poppins-Light.ttf", 300],
  ["Poppins-Medium.ttf", 500],
  ["Poppins-SemiBold.ttf", 600],
  ["Poppins-Bold.ttf", 700],
  ["Poppins-ExtraBold.ttf", 800],
  ["Poppins-Black.ttf", 900],
];
const fontHandle = delayRender("Loading Poppins");
Promise.all(
  weights.map(([file, w]) => {
    const f = new FontFace("Poppins", `url(${staticFile(`fonts/${file}`)})`, {
      weight: String(w),
    });
    return f.load().then((loaded) => document.fonts.add(loaded));
  }),
)
  .then(() => continueRender(fontHandle))
  .catch((e) => {
    console.error(e);
    continueRender(fontHandle);
  });

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Text sits inside a social safe area: clear of the top bar,
// the right-hand action buttons and the bottom caption zone.
const SAFE_LEFT = 96;

// ---- Word reveal: each line slides up from behind a mask ----
const Line: React.FC<{
  children: React.ReactNode;
  delay: number;
  size: number;
  weight?: number;
  color: string;
  exitAt?: number;
}> = ({ children, delay, size, weight = 700, color, exitAt }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 18], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const out =
    exitAt === undefined
      ? 0
      : interpolate(frame - exitAt, [0, 12], [0, 1], {
          ...clamp,
          easing: EASE_IO,
        });
  return (
    <div style={{ overflow: "hidden", paddingBottom: size * 0.08 }}>
      <div
        style={{
          fontFamily: "Poppins",
          fontWeight: weight,
          fontSize: size,
          lineHeight: 1.02,
          letterSpacing: -size * 0.03,
          color,
          transform: `translateY(${(1 - p) * 110 - out * 110}%)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ---- Bauhaus tile wipe: quarter circles grow into full squares ----
const TileWipe: React.FC<{ color: string; corners?: number }> = ({
  color,
  corners = 0,
}) => {
  const frame = useCurrentFrame();
  const cols = 4;
  const rows = 7;
  const size = 1080 / cols;
  const tiles = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const delay = (r + c) * 1.6;
      const p = interpolate(frame - delay, [0, 12], [0, 1], {
        ...clamp,
        easing: EASE_IO,
      });
      const corner = (r * 3 + c + corners) % 4;
      const origin = ["0% 0%", "100% 0%", "100% 100%", "0% 100%"][corner];
      const radiusKey = [
        "borderBottomRightRadius",
        "borderBottomLeftRadius",
        "borderTopLeftRadius",
        "borderTopRightRadius",
      ][corner];
      const radius = interpolate(p, [0.6, 1], [size, 0], clamp);
      tiles.push(
        <div
          key={`${r}-${c}`}
          style={{
            position: "absolute",
            left: c * size,
            top: r * size,
            width: size + 1,
            height: size + 1,
            backgroundColor: color,
            transformOrigin: origin,
            transform: `scale(${p})`,
            [radiusKey]: radius,
          }}
        />,
      );
    }
  }
  return <AbsoluteFill>{tiles}</AbsoluteFill>;
};

// Small square accent, taken from the logo's turquoise square
const Square: React.FC<{ delay: number; color: string; size?: number }> = ({
  delay,
  color,
  size = 56,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 14], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        transform: `scale(${p})`,
      }}
    />
  );
};

// ---- Scene 1: hook ----
const SceneHook: React.FC = () => (
  <AbsoluteFill
    style={{ backgroundColor: RED, justifyContent: "center", paddingLeft: SAFE_LEFT }}
  >
    <Line delay={4} size={176} weight={500} color={WHITE}>
      dari satu
    </Line>
    <Line delay={10} size={196} weight={800} color={WHITE}>
      langkah
    </Line>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 28 }}>
      <Line delay={16} size={196} weight={800} color={WHITE}>
        kecil
      </Line>
      <div style={{ marginBottom: 60 }}>
        <Square delay={30} color={TEAL} size={72} />
      </div>
    </div>
  </AbsoluteFill>
);

// ---- Scene 2: community ----
const SceneCommunity: React.FC = () => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [14, 80], [1, 1.06], clamp);
  return (
    <AbsoluteFill
      style={{ backgroundColor: TEAL, justifyContent: "center", paddingLeft: SAFE_LEFT }}
    >
      <Line delay={4} size={108} weight={500} color={INK}>
        lahir sebuah
      </Line>
      <div style={{ transform: `scale(${push})`, transformOrigin: "0% 50%" }}>
        <Line delay={10} size={184} weight={900} color={WHITE}>
          komuniti
        </Line>
      </div>
      <Line delay={18} size={150} weight={800} color={INK}>
        usahawan.
      </Line>
    </AbsoluteFill>
  );
};

// ---- Scene 3: reach ----
const QuarterIcon: React.FC<{ color: string; delay: number; corner: number }> = ({
  color,
  delay,
  corner,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const key = [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomRightRadius",
    "borderBottomLeftRadius",
  ][corner];
  return (
    <div
      style={{
        width: 110,
        height: 110,
        backgroundColor: color,
        [key]: 110,
        transform: `rotate(${(1 - p) * -90}deg) scale(${p})`,
      }}
    />
  );
};

const SceneReach: React.FC = () => {
  const rows: [string, string, number][] = [
    ["Malaysia", RED, 0],
    ["Singapura", TEAL, 1],
    ["Brunei", INK, 2],
  ];
  return (
    <AbsoluteFill
      style={{ backgroundColor: WHITE, justifyContent: "center", paddingLeft: SAFE_LEFT }}
    >
      <Line delay={2} size={72} weight={500} color={INK}>
        menghubungkan
      </Line>
      <Line delay={5} size={72} weight={500} color={INK}>
        usahawan di
      </Line>
      <div style={{ height: 40 }} />
      {rows.map(([name, color, i]) => (
        <div
          key={name}
          style={{ display: "flex", alignItems: "center", gap: 36, marginBottom: 22 }}
        >
          <QuarterIcon color={color} delay={10 + i * 8} corner={i} />
          <Line delay={12 + i * 8} size={140} weight={800} color={color}>
            {name}
          </Line>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---- Scene 4: values ----
const SceneValues: React.FC = () => {
  const frame = useCurrentFrame();
  const words: [string, string][] = [
    ["tenaga.", RED],
    ["kemajuan.", TEAL],
    ["perpaduan.", WHITE],
  ];
  return (
    <AbsoluteFill
      style={{ backgroundColor: INK, justifyContent: "center", paddingLeft: SAFE_LEFT }}
    >
      {words.map(([w, color], i) => {
        const start = 2 + i * 18;
        // earlier words step back when the next one lands
        const dim =
          i < words.length - 1
            ? interpolate(frame - (start + 18), [0, 10], [1, 0.35], clamp)
            : 1;
        return (
          <div key={w} style={{ opacity: dim }}>
            <Line delay={start} size={170} weight={800} color={color}>
              {w}
            </Line>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---- Pattern beat: official Bauhaus pattern sweeps through ----
const PatternBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, 26], [1920, 0], { ...clamp, easing: EASE_IO });
  const zoom = interpolate(frame, [0, 34], [1.25, 1.1], clamp);
  return (
    <AbsoluteFill style={{ transform: `translateY(${y}px)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundColor: RED }} />
      <Img
        src={staticFile("brand/sasia-pattern.svg")}
        style={{
          position: "absolute",
          width: 1920,
          height: 1920,
          left: -420,
          top: 0,
          transform: `scale(${zoom})`,
        }}
      />
    </AbsoluteFill>
  );
};

// ---- Scene 5: logo end card ----
const SceneLogo: React.FC = () => {
  const frame = useCurrentFrame();
  // white panel grows from the centre like the logo's rounded corner
  const reveal = interpolate(frame, [0, 20], [0, 1], { ...clamp, easing: EASE_IO });
  const logoIn = interpolate(frame, [14, 34], [0, 1], { ...clamp, easing: EASE_OUT });
  const tagIn = interpolate(frame, [30, 48], [0, 1], { ...clamp, easing: EASE_OUT });
  const bar = interpolate(frame, [40, 60], [0, 160], { ...clamp, easing: EASE_OUT });
  const r = reveal * 1200;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundColor: WHITE,
          clipPath: `circle(${r}px at 50% 50%)`,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Img
          src={staticFile("brand/sasia-logo-color.png")}
          style={{
            width: 760,
            opacity: logoIn,
            transform: `translateY(${(1 - logoIn) * 40}px)`,
          }}
        />
        <div
          style={{
            height: 10,
            width: bar,
            backgroundColor: RED,
            marginTop: 72,
            marginBottom: 40,
          }}
        />
        <div
          style={{
            fontFamily: "Poppins",
            fontWeight: 500,
            fontSize: 54,
            letterSpacing: -1,
            color: INK,
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 24}px)`,
            textAlign: "center",
          }}
        >
          membina usahawan, bersama.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- Timeline (30 fps, 450 frames = 15 s) ----
export const SAsiaTypo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: RED }}>
      <Sequence from={0} durationInFrames={84}>
        <SceneHook />
      </Sequence>
      <Sequence from={66} durationInFrames={30}>
        <TileWipe color={TEAL} />
      </Sequence>
      <Sequence from={84} durationInFrames={90}>
        <SceneCommunity />
      </Sequence>
      <Sequence from={156} durationInFrames={30}>
        <TileWipe color={WHITE} corners={1} />
      </Sequence>
      <Sequence from={174} durationInFrames={90}>
        <SceneReach />
      </Sequence>
      <Sequence from={246} durationInFrames={30}>
        <TileWipe color={INK} corners={2} />
      </Sequence>
      <Sequence from={264} durationInFrames={90}>
        <SceneValues />
      </Sequence>
      <Sequence from={340} durationInFrames={110}>
        <PatternBeat />
      </Sequence>
      <Sequence from={372} durationInFrames={78}>
        <SceneLogo />
      </Sequence>
    </AbsoluteFill>
  );
};
