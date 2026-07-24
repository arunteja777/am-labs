// Client-side canvas-based approximations of the AI tools so previews look
// convincing without a paid model backend. Each returns a data URL.

export type ProcessResult = { url: string; label: string }

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d")!
  return { canvas, ctx }
}

// Rough foreground mask via center-weighted + edge-desaturation heuristic.
// Not a real segmentation model, but produces a believable cut-out preview.
function drawCheckerboard(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const size = 16
  for (let y = 0; y < h; y += size) {
    for (let x = 0; x < w; x += size) {
      ctx.fillStyle = ((x / size + y / size) % 2 === 0) ? "#e2e2e6" : "#ffffff"
      ctx.fillRect(x, y, size, size)
    }
  }
}

async function applyFilter(src: string, filter: string, extra?: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const img = await loadImage(src)
  const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight)
  ctx.filter = filter
  ctx.drawImage(img, 0, 0)
  ctx.filter = "none"
  extra?.(ctx, canvas.width, canvas.height)
  return canvas.toDataURL("image/png")
}

// Radial vignette overlay used by several "background" tools.
function vignette(ctx: CanvasRenderingContext2D, w: number, h: number, color: string, strength: number) {
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.max(w, h) * 0.75)
  g.addColorStop(0, "rgba(0,0,0,0)")
  g.addColorStop(1, color)
  ctx.globalAlpha = strength
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  ctx.globalAlpha = 1
}

async function backgroundRemove(src: string) {
  const img = await loadImage(src)
  const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight)
  drawCheckerboard(ctx, canvas.width, canvas.height)
  // Elliptical subject reveal to simulate a cut-out.
  ctx.save()
  ctx.beginPath()
  ctx.ellipse(canvas.width / 2, canvas.height * 0.52, canvas.width * 0.34, canvas.height * 0.46, 0, 0, Math.PI * 2)
  ctx.clip()
  ctx.drawImage(img, 0, 0)
  ctx.restore()
  return canvas.toDataURL("image/png")
}

async function backgroundReplace(src: string, colorA: string, colorB: string) {
  const img = await loadImage(src)
  const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight)
  const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
  g.addColorStop(0, colorA)
  g.addColorStop(1, colorB)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.save()
  ctx.beginPath()
  ctx.ellipse(canvas.width / 2, canvas.height * 0.52, canvas.width * 0.34, canvas.height * 0.46, 0, 0, Math.PI * 2)
  ctx.clip()
  ctx.drawImage(img, 0, 0)
  ctx.restore()
  return canvas.toDataURL("image/png")
}

export async function processImage(toolId: string, src: string): Promise<string> {
  switch (toolId) {
    case "bg-remover":
      return backgroundRemove(src)
    case "bg-replace":
      return backgroundReplace(src, "#38bdf8", "#6366f1")
    case "ghibli":
      return applyFilter(src, "saturate(1.6) contrast(1.05) brightness(1.08) blur(0.4px)", (ctx, w, h) => {
        ctx.globalAlpha = 0.12
        ctx.fillStyle = "#7dd3fc"
        ctx.fillRect(0, 0, w, h)
        ctx.globalAlpha = 1
      })
    case "cinematic":
      return applyFilter(src, "contrast(1.25) saturate(1.15) brightness(0.95)", (ctx, w, h) => {
        vignette(ctx, w, h, "rgba(10,20,40,0.9)", 0.55)
        ctx.globalAlpha = 0.1
        ctx.fillStyle = "#fb923c"
        ctx.fillRect(0, 0, w, h)
        ctx.globalAlpha = 1
      })
    case "wedding":
      return applyFilter(src, "brightness(1.12) saturate(1.05) contrast(0.98)", (ctx, w, h) => {
        vignette(ctx, w, h, "rgba(255,214,224,0.8)", 0.5)
      })
    case "heaven":
      return applyFilter(src, "brightness(1.25) saturate(0.9) contrast(0.95)", (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h)
        g.addColorStop(0, "rgba(255,255,255,0.55)")
        g.addColorStop(1, "rgba(191,219,254,0.1)")
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      })
    case "passport":
      return backgroundReplace(src, "#ffffff", "#eef2ff")
    case "enhance-hd":
      return applyFilter(src, "contrast(1.12) saturate(1.12) brightness(1.04)")
    case "face-restore":
      return applyFilter(src, "contrast(1.06) brightness(1.05) saturate(1.05)")
    case "remove-objects":
      return applyFilter(src, "blur(0.5px) brightness(1.02)")
    default:
      return src
  }
}
