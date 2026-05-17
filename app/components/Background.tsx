export default function Background() {
  return (
    <>
      {/* Grid */}
      <div className="grid-bg" />

      {/* Glow orbs */}
      <div
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 700,
          height: 700,
          background: "rgba(56,189,248,0.07)",
          top: -200,
          left: -200,
          filter: "blur(120px)",
        }}
      />
      <div
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 600,
          height: 600,
          background: "rgba(129,140,248,0.06)",
          bottom: "10%",
          right: -200,
          filter: "blur(120px)",
        }}
      />
      <div
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 400,
          height: 400,
          background: "rgba(245,158,11,0.05)",
          top: "60%",
          left: "30%",
          filter: "blur(120px)",
        }}
      />
    </>
  );
}
