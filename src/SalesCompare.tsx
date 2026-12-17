import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type SalesCompareProps = {
  title: string;
  months: string[];
  // Jualan dalam RM juta. Guna null kalau bulan itu belum ada data.
  sales2025: (number | null)[];
  sales2026: (number | null)[];
  color2025: string;
  color2026: string;
  bgColor: string;
  textColor: string;
};

const FONT = "Arial, Helvetica, sans-serif";

const fmt = (v: number) => `RM${v.toFixed(2)}m`;

// Video menegak 9:16: tajuk, carta bar bulanan, kemudian jumlah dan % beza.
export const SalesCompare: React.FC<SalesCompareProps> = ({
  title,
  months,
  sales2025,
  sales2026,
  color2025,
  color2026,
  bgColor,
  textColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Banding hanya bulan yang ada data untuk kedua-dua tahun (tempoh sama).
  const both = months
    .map((m, i) => ({ m, a: sales2025[i], b: sales2026[i] }))
    .filter((r): r is { m: string; a: number; b: number } => r.a != null && r.b != null);
  const total25 = both.reduce((s, r) => s + r.a, 0);
  const total26 = both.reduce((s, r) => s + r.b, 0);
  const diff = total26 - total25;
  const pct = total25 ? (diff / total25) * 100 : 0;
  // Kalau belum ada data 2025, tunjuk jumlah 2026 sahaja.
  const only26 = months
    .map((m, i) => ({ m, b: sales2026[i] }))
    .filter((r): r is { m: string; b: number } => r.b != null);
  const has25 = both.length > 0;
  const shown = has25 ? both : only26;
  const period = shown.length ? `${shown[0].m}–${shown[shown.length - 1].m}` : "";
  const total26Only = only26.reduce((s, r) => s + r.b, 0);

  const max = Math.max(
    ...months.flatMap((_, i) => [sales2025[i] ?? 0, sales2026[i] ?? 0]),
    1,
  );

  const titleIn = spring({ frame, fps, config: { damping: 200 } });
  const chartStart = 1.5 * fps;
  const summaryStart = 8 * fps;
  const chartOut = interpolate(frame, [summaryStart - 10, summaryStart], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const summaryIn = spring({ frame: frame - summaryStart, fps, config: { damping: 200 } });

  const chartH = 1000;
  const barW = 30;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, fontFamily: FONT, color: textColor }}>
      {/* Jalur atas */}
      <div style={{ height: 24, backgroundColor: color2026 }} />

      <div
        style={{
          textAlign: "center",
          marginTop: 110,
          padding: "0 60px",
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [40, 0])}px)`,
        }}
      >
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontSize: 44, marginTop: 20, opacity: 0.7 }}>
          Monthly sales (RM million){period ? ` · ${period}` : ""}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 48, marginTop: 36, fontSize: 44 }}>
          {[
            ["2025", color2025],
            ["2026", color2026],
          ].map(([label, c]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 6, backgroundColor: c }} />
              <span style={{ fontWeight: 700 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Carta bar */}
      <div
        style={{
          position: "absolute",
          left: 50,
          right: 50,
          top: 560,
          height: chartH + 80,
          opacity: chartOut,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: chartH,
            height: 3,
            backgroundColor: textColor,
            opacity: 0.3,
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {months.map((m, i) => {
            const grow = spring({
              frame: frame - chartStart - i * 5,
              fps,
              config: { damping: 200 },
            });
            const bar = (v: number | null, c: string) => (
              <div
                style={{
                  width: barW,
                  height: v == null ? 0 : (v / max) * (chartH - 40) * grow,
                  backgroundColor: c,
                  borderRadius: "6px 6px 0 0",
                }}
              />
            );
            return (
              <div key={m} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ height: chartH, display: "flex", alignItems: "flex-end", gap: 4 }}>
                  {bar(sales2025[i], color2025)}
                  {bar(sales2026[i], color2026)}
                </div>
                <div style={{ fontSize: 30, marginTop: 16, fontWeight: 700 }}>{m}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ringkasan */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 600,
          opacity: summaryIn,
          transform: `translateY(${interpolate(summaryIn, [0, 1], [60, 0])}px)`,
        }}
      >
        {(has25
          ? [
              ["2025", total25, color2025],
              ["2026", total26, color2026],
            ]
          : [["2026", total26Only, color2026]]
        ).map(([label, v, c]) => (
          <div
            key={label as string}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "36px 44px",
              marginBottom: 28,
              borderRadius: 24,
              border: `6px solid ${c}`,
            }}
          >
            <span style={{ fontSize: 60, fontWeight: 800 }}>{label}</span>
            <span style={{ fontSize: 72, fontWeight: 800 }}>{fmt(v as number)}</span>
          </div>
        ))}
        {has25 ? (
        <div
          style={{
            marginTop: 40,
            padding: "48px 44px",
            borderRadius: 24,
            backgroundColor: color2026,
            color: "#FFFFFF",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 48 }}>Difference</div>
          <div style={{ fontSize: 110, fontWeight: 800, lineHeight: 1.2 }}>
            {pct >= 0 ? "▲" : "▼"} {Math.abs(pct).toFixed(1)}%
          </div>
          <div style={{ fontSize: 54, fontWeight: 700 }}>
            {diff >= 0 ? "+" : "−"}
            {fmt(Math.abs(diff))}
          </div>
        </div>
        ) : (
          <div style={{ fontSize: 44, textAlign: "center", opacity: 0.7, marginTop: 20 }}>
            {period} total · 2025 data pending
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
