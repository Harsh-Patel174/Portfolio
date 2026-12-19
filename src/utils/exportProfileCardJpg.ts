import { PROFILE } from '../data/portfolioData'

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`))
    img.src = src
  })
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + w - radius, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
  ctx.lineTo(x + w, y + h - radius)
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h)
  ctx.lineTo(x + radius, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

function drawCornerBracket(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dx: number,
  dy: number,
  size: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + dx * size, y)
  ctx.lineTo(x, y)
  ctx.lineTo(x, y + dy * size)
  ctx.stroke()
}

/**
 * Renders the Shareable Profile Card onto a high-DPI 920x1040 canvas.
 */
async function renderProfileCardCanvas(): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready
  }

  const [portrait, qrImg] = await Promise.all([
    loadImage(PROFILE.portraitUrl),
    loadImage('/images/id-qrcode.png'),
  ])

  const W = 920
  const H = 1040
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('2D canvas context unavailable')
  }

  const host = PROFILE.websiteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const monoFont = '"JetBrains Mono", ui-monospace, monospace'
  const sansFont = '"Inter", system-ui, -apple-system, sans-serif'
  const serifFont = '"Newsreader", Georgia, serif'

  // Base dark studio background (opaque for JPEG)
  ctx.fillStyle = '#0d0d0f'
  ctx.fillRect(0, 0, W, H)

  // Dot-matrix background grid
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)'
  for (let gx = 20; gx < W; gx += 40) {
    for (let gy = 20; gy < H; gy += 40) {
      ctx.beginPath()
      ctx.arc(gx, gy, 1.8, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Outer card frame stroke
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)'
  ctx.lineWidth = 2
  drawRoundedRectPath(ctx, 1, 1, W - 2, H - 2, 42)
  ctx.stroke()

  // Corner viewfinder ticks
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)'
  ctx.lineWidth = 2
  drawCornerBracket(ctx, 26, 26, 1, 1, 18)
  drawCornerBracket(ctx, W - 26, 26, -1, 1, 18)
  drawCornerBracket(ctx, 26, H - 26, 1, -1, 18)
  drawCornerBracket(ctx, W - 26, H - 26, -1, -1, 18)

  const pad = 54

  // Top status pill ("OPEN TO WORK · 2026")
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)'
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'
  ctx.lineWidth = 2
  drawRoundedRectPath(ctx, pad, 56, 338, 56, 28)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#d71921'
  ctx.beginPath()
  ctx.arc(pad + 30, 84, 7, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#ffffff'
  ctx.font = `500 20px ${monoFont}`
  ctx.textBaseline = 'middle'
  ctx.fillText('OPEN TO WORK · 2026', pad + 52, 85)

  // Top-right ID code
  ctx.fillStyle = '#a3a3a3'
  ctx.font = `500 21px ${monoFont}`
  ctx.textAlign = 'right'
  ctx.fillText('ID // HNP-01', W - pad, 85)
  ctx.textAlign = 'left'

  // Top hairline divider
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(pad, 144)
  ctx.lineTo(W - pad, 144)
  ctx.stroke()

  // Portrait avatar (cover cropped top-aligned)
  const avatarX = pad
  const avatarY = 192
  const avatarSize = 176

  ctx.save()
  drawRoundedRectPath(ctx, avatarX, avatarY, avatarSize, avatarSize, 30)
  ctx.clip()

  const scale = Math.max(avatarSize / portrait.width, avatarSize / portrait.height)
  const drawW = portrait.width * scale
  const drawH = portrait.height * scale
  const drawX = avatarX + (avatarSize - drawW) / 2
  const drawY = avatarY
  ctx.drawImage(portrait, drawX, drawY, drawW, drawH)
  ctx.restore()

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)'
  ctx.lineWidth = 2
  drawRoundedRectPath(ctx, avatarX, avatarY, avatarSize, avatarSize, 30)
  ctx.stroke()

  // Name, Role, Location next to portrait
  const textX = avatarX + avatarSize + 36
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#ffffff'
  ctx.font = `400 70px ${serifFont}`
  ctx.fillText(PROFILE.name, textX, 254)

  ctx.fillStyle = '#e5e5e5'
  ctx.font = `400 28px ${sansFont}`
  ctx.fillText('Full-Stack MERN Developer', textX, 304)

  ctx.fillStyle = '#a3a3a3'
  ctx.font = `500 21px ${monoFont}`
  ctx.fillText('VADODARA, IN · NIXAFIN INTERN', textX, 348)

  // Two spec boxes (Education & Credentials)
  const boxY = 420
  const boxGap = 24
  const boxW = (W - pad * 2 - boxGap) / 2
  const boxH = 128

  const boxes = [
    { label: 'EDUCATION', value: "PARUL UNIV · BCA '27" },
    { label: 'CREDENTIALS', value: 'AWS ML 97% · LLM 73%' },
  ]
  boxes.forEach((box, idx) => {
    const bx = pad + idx * (boxW + boxGap)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)'
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)'
    ctx.lineWidth = 2
    drawRoundedRectPath(ctx, bx, boxY, boxW, boxH, 24)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#737373'
    ctx.font = `500 19px ${monoFont}`
    ctx.fillText(box.label, bx + 28, boxY + 46)

    ctx.fillStyle = '#ffffff'
    ctx.font = `500 24px ${monoFont}`
    ctx.fillText(box.value, bx + 28, boxY + 92)
  })

  // Stack pills row
  const pills = ['REACT', 'NODE.JS', 'MONGODB', 'TAILWIND', 'FRAMER MOTION']
  let pillX = pad
  let pillY = 594
  const pillH = 54
  const pillGap = 14
  ctx.font = `500 20px ${monoFont}`

  for (const label of pills) {
    const textW = ctx.measureText(label).width
    const pillW = Math.ceil(textW + 44)
    if (pillX + pillW > W - pad) {
      pillX = pad
      pillY += pillH + 14
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)'
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)'
    ctx.lineWidth = 2
    drawRoundedRectPath(ctx, pillX, pillY, pillW, pillH, 16)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#e5e5e5'
    ctx.textBaseline = 'middle'
    ctx.fillText(label, pillX + 22, pillY + pillH / 2 + 1)
    pillX += pillW + pillGap
  }

  // Bottom QR & Share Identity Dock
  const dockY = 768
  const dockH = 214
  const dockW = W - pad * 2

  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)'
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)'
  ctx.lineWidth = 2
  drawRoundedRectPath(ctx, pad, dockY, dockW, dockH, 32)
  ctx.fill()
  ctx.stroke()

  // Crisp white QR plate inside dock
  const qrPlateSize = 158
  const qrPlateX = pad + 28
  const qrPlateY = dockY + (dockH - qrPlateSize) / 2
  ctx.fillStyle = '#ffffff'
  drawRoundedRectPath(ctx, qrPlateX, qrPlateY, qrPlateSize, qrPlateSize, 22)
  ctx.fill()

  const qrPad = 14
  ctx.drawImage(
    qrImg,
    qrPlateX + qrPad,
    qrPlateY + qrPad,
    qrPlateSize - qrPad * 2,
    qrPlateSize - qrPad * 2,
  )

  const infoX = qrPlateX + qrPlateSize + 34
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#a3a3a3'
  ctx.font = `500 20px ${monoFont}`
  ctx.fillText('SCAN QR TO VISIT PORTFOLIO', infoX, dockY + 72)

  ctx.fillStyle = '#ffffff'
  ctx.font = `500 28px ${monoFont}`
  ctx.fillText(host, infoX, dockY + 116)

  ctx.fillStyle = '#737373'
  ctx.font = `500 19px ${monoFont}`
  ctx.fillText('MERN · TYPESCRIPT · TAILWIND · GSAP', infoX, dockY + 162)

  return canvas
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result)
        else reject(new Error(`Failed to export ${mime} blob`))
      },
      mime,
      quality,
    )
  })
}

export async function generateProfileCardJpgBlob(): Promise<Blob> {
  const canvas = await renderProfileCardCanvas()
  return canvasToBlob(canvas, 'image/jpeg', 0.95)
}

/**
 * Copies the rendered profile card image to the system clipboard.
 * Uses image/jpeg when supported by ClipboardItem, falling back to image/png (universally accepted by browsers).
 */
export async function copyProfileCardImageToClipboard(): Promise<void> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard?.write ||
    typeof ClipboardItem === 'undefined'
  ) {
    throw new Error('Clipboard image write not supported in this browser')
  }

  const canvas = await renderProfileCardCanvas()
  const supportsJpegClipboard =
    typeof ClipboardItem.supports === 'function' && ClipboardItem.supports('image/jpeg')

  const mime = supportsJpegClipboard ? 'image/jpeg' : 'image/png'
  const blobPromise = canvasToBlob(canvas, mime, supportsJpegClipboard ? 0.95 : undefined)
  await navigator.clipboard.write([new ClipboardItem({ [mime]: blobPromise })])
}

export function triggerJpgDownload(blob: Blob, filename = 'harsh-n-patel-card.jpg') {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
