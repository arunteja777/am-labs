export function MeshBackground() {
  return (
    <div className="mesh-bg" aria-hidden="true">
      <div
        className="mesh-blob animate-float-slow"
        style={{
          top: "-10%",
          left: "-5%",
          width: "45vw",
          height: "45vw",
          background: "oklch(0.68 0.19 265)",
        }}
      />
      <div
        className="mesh-blob animate-float-slow"
        style={{
          top: "20%",
          right: "-10%",
          width: "40vw",
          height: "40vw",
          background: "oklch(0.72 0.15 200)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="mesh-blob animate-float-slow"
        style={{
          bottom: "-15%",
          left: "20%",
          width: "38vw",
          height: "38vw",
          background: "oklch(0.72 0.15 340)",
          animationDelay: "-12s",
        }}
      />
    </div>
  )
}
