import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { SkillKeySpec } from './SkillKeycaps'

interface ThreeKeyboardCanvasProps {
  skills: SkillKeySpec[]
  selectedId: string
  hoveredId: string | null
  onSelect: (id: string) => void
  onHoverChange: (id: string | null) => void
  onContextUnavailable?: () => void
}

interface KeycapRig {
  skillId: string
  group: THREE.Group
  targetY: number
  currentY: number
  velocityY: number
  baseScale: number
  clickImpulse: number
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const hw = width / 2
  const hh = height / 2
  const r = Math.min(radius, hw * 0.9, hh * 0.9)
  const shape = new THREE.Shape()
  shape.moveTo(-hw + r, -hh)
  shape.lineTo(hw - r, -hh)
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r)
  shape.lineTo(hw, hh - r)
  shape.quadraticCurveTo(hw, hh, hw - r, hh)
  shape.lineTo(-hw + r, hh)
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r)
  shape.lineTo(-hw, -hh + r)
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh)
  return shape
}

/**
 * Builds a realistic sculpted PBT keycap body geometry:
 * rounded base, beveled edges, subtle inward taper toward the crown, and a concave finger dish.
 */
function createSculptedKeycapGeometry(): THREE.BufferGeometry {
  const shape = createRoundedRectShape(0.84, 0.84, 0.14)
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.315,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.055,
    bevelSegments: 4,
    curveSegments: 8,
  })

  // Rotate so extrusion lies along +Y (bottom at y = -0.065, flat inner crown at y = 0.380)
  geometry.rotateX(-Math.PI / 2)

  const pos = geometry.attributes.position
  const minY = -0.065
  const maxY = 0.38
  const spanY = maxY - minY

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)

    const t = THREE.MathUtils.clamp((y - minY) / spanY, 0, 1)
    // Taper inward smoothly from skirt base to top crown
    const taper = 1 - t * 0.19
    pos.setXYZ(i, x * taper, y, z * taper)
  }

  pos.needsUpdate = true
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Builds the concave rounded top face plate strictly above the body plateau (y >= 0.391 > 0.380)
 * so the high-DPI tech icon decal never clips underneath the extruded cap geometry.
 */
function createKeycapTopPlateGeometry(): THREE.BufferGeometry {
  const half = 0.338
  const cornerRadius = 0.092
  const innerLimit = half - cornerRadius
  const plate = new THREE.PlaneGeometry(half * 2, half * 2, 16, 16)
  plate.rotateX(-Math.PI / 2)

  const pos = plate.attributes.position
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i)
    let z = pos.getZ(i)

    // Smoothly clamp outer corners inside rounded-rectangle boundary
    const ax = Math.abs(x)
    const az = Math.abs(z)
    if (ax > innerLimit && az > innerLimit) {
      const dx = ax - innerLimit
      const dz = az - innerLimit
      const dist = Math.hypot(dx, dz)
      if (dist > cornerRadius) {
        const clamped = cornerRadius / dist
        x = Math.sign(x) * (innerLimit + dx * clamped)
        z = Math.sign(z) * (innerLimit + dz * clamped)
      }
    }

    const r2 = x * x + z * z
    const dishSlope = THREE.MathUtils.clamp(r2 / 0.22, 0, 1)
    const ny = 0.391 + dishSlope * 0.017
    pos.setXYZ(i, x, ny, z)
  }

  pos.needsUpdate = true
  plate.computeVertexNormals()
  return plate
}

function createKeycapFaceTexture(skill: SkillKeySpec): THREE.CanvasTexture {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (ctx) {
    // Rich molded PBT top-face gradient
    const grad = ctx.createLinearGradient(0, 0, size, size)
    grad.addColorStop(0, skill.faceHex)
    grad.addColorStop(1, skill.faceAccentHex)
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)

    // Subtle specular highlight sheen on top-left corner
    const sheen = ctx.createRadialGradient(size * 0.25, size * 0.2, 10, size * 0.25, size * 0.2, size * 0.7)
    sheen.addColorStop(0, 'rgba(255,255,255,0.14)')
    sheen.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = sheen
    ctx.fillRect(0, 0, size, size)

    // Subtle rounded inner border frame like double-shot molded legends
    ctx.strokeStyle = 'rgba(255,255,255,0.10)'
    ctx.lineWidth = 4
    ctx.strokeRect(20, 20, size - 40, size - 40)

    // Center skill icon graphic
    ctx.save()
    ctx.fillStyle = skill.inkColor
    ctx.strokeStyle = skill.inkColor
    skill.drawTexture(ctx, size)
    ctx.restore()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.48)
    grad.addColorStop(0, 'rgba(0,0,0,0.68)')
    grad.addColorStop(0.55, 'rgba(0,0,0,0.28)')
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

export function ThreeKeyboardCanvas({
  skills,
  selectedId,
  hoveredId,
  onSelect,
  onHoverChange,
  onContextUnavailable,
}: ThreeKeyboardCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const selectedIdRef = useRef(selectedId)
  const hoveredIdRef = useRef(hoveredId)
  const onSelectRef = useRef(onSelect)
  const onHoverChangeRef = useRef(onHoverChange)
  const onContextUnavailableRef = useRef(onContextUnavailable)

  useEffect(() => {
    selectedIdRef.current = selectedId
    hoveredIdRef.current = hoveredId
    onSelectRef.current = onSelect
    onHoverChangeRef.current = onHoverChange
    onContextUnavailableRef.current = onContextUnavailable
  }, [selectedId, hoveredId, onSelect, onHoverChange, onContextUnavailable])

  const rigsRef = useRef<Map<string, KeycapRig>>(new Map())

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      onContextUnavailableRef.current?.()
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.14
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.touchAction = 'pan-y'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()

    // Studio reflection environment for realistic PBR keycap and aluminum highlights
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironment()
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04)
    scene.environment = envTarget.texture
    roomEnv.dispose()
    pmremGenerator.dispose()

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60)

    const updateSize = () => {
      const rect = container.getBoundingClientRect()
      const width = Math.max(rect.width, 280)
      const height = Math.max(rect.height, 260)
      renderer.setSize(width, height, false)
      camera.aspect = width / height

      // Pull camera back gracefully on desktop and mobile so all 4 chassis corners stay comfortably inside bounds
      const aspectFactor = camera.aspect < 1.38 ? 1.38 / Math.max(camera.aspect, 0.78) : 1.06
      const basePos = new THREE.Vector3(-2.6, 7.6, 8.5).multiplyScalar(aspectFactor)
      camera.position.copy(basePos)
      camera.lookAt(0, 0.02, 0.12)
      camera.updateProjectionMatrix()
    }
    updateSize()

    // Lighting rig: soft overhead key, cool rim, crisp fill
    const hemiLight = new THREE.HemisphereLight('#f4f4f5', '#09090b', 0.48)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.85)
    keyLight.position.set(4.5, 9.5, 5.5)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 24
    keyLight.shadow.camera.left = -4.5
    keyLight.shadow.camera.right = 4.5
    keyLight.shadow.camera.top = 4.5
    keyLight.shadow.camera.bottom = -4.5
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight('#d4e4ff', 0.72)
    rimLight.position.set(-6, 5, -5)
    scene.add(rimLight)

    const redAccentLight = new THREE.PointLight('#d71921', 0.35, 10)
    redAccentLight.position.set(-3.2, 1.4, -2.5)
    scene.add(redAccentLight)

    // Disposables registry
    const geometries: THREE.BufferGeometry[] = []
    const materials: THREE.Material[] = []
    const textures: THREE.Texture[] = []

    const boardGroup = new THREE.Group()
    // Classic mechanical keyboard typing incline + crisp front three-quarter orientation
    boardGroup.rotation.set(0.05, 0.06, 0)
    scene.add(boardGroup)

    // Contact shadow plane underneath chassis
    const shadowTex = createSoftShadowTexture()
    textures.push(shadowTex)
    const shadowGeo = new THREE.PlaneGeometry(8.2, 7.0)
    geometries.push(shadowGeo)
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
    materials.push(shadowMat)
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat)
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -0.52
    boardGroup.add(shadowPlane)

    // Anodized dark aluminum chassis housing
    const cols = 5
    const rows = 4
    const pitchX = 1.08
    const pitchZ = 1.08
    const deckW = cols * pitchX + 0.56
    const deckD = rows * pitchZ + 0.64

    const caseShape = createRoundedRectShape(deckW, deckD, 0.34)
    const caseGeo = new THREE.ExtrudeGeometry(caseShape, {
      depth: 0.44,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 5,
      curveSegments: 10,
    })
    caseGeo.rotateX(-Math.PI / 2)
    geometries.push(caseGeo)

    const caseMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#16161a'),
      roughness: 0.34,
      metalness: 0.68,
      clearcoat: 0.25,
      clearcoatRoughness: 0.42,
    })
    materials.push(caseMat)

    const caseMesh = new THREE.Mesh(caseGeo, caseMat)
    caseMesh.position.y = -0.42
    caseMesh.castShadow = true
    caseMesh.receiveShadow = true
    boardGroup.add(caseMesh)

    // Recessed inner switch plate
    const plateShape = createRoundedRectShape(deckW - 0.34, deckD - 0.38, 0.2)
    const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
      curveSegments: 8,
    })
    plateGeo.rotateX(-Math.PI / 2)
    geometries.push(plateGeo)

    const plateMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#09090b'),
      roughness: 0.78,
      metalness: 0.18,
    })
    materials.push(plateMat)

    const plateMesh = new THREE.Mesh(plateGeo, plateMat)
    plateMesh.position.set(0, 0.055, 0.02)
    plateMesh.receiveShadow = true
    boardGroup.add(plateMesh)

    // Nothing crimson LED dot on top-left bezel + brushed aluminum accent bar on top-right
    const ledGeo = new THREE.SphereGeometry(0.055, 16, 16)
    geometries.push(ledGeo)
    const ledMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d71921'),
      emissive: new THREE.Color('#d71921'),
      emissiveIntensity: 2.2,
      roughness: 0.2,
    })
    materials.push(ledMat)
    const ledMesh = new THREE.Mesh(ledGeo, ledMat)
    ledMesh.position.set(-deckW / 2 + 0.34, 0.11, -deckD / 2 + 0.24)
    boardGroup.add(ledMesh)

    const accentBarGeo = new THREE.BoxGeometry(0.62, 0.035, 0.05)
    geometries.push(accentBarGeo)
    const accentBarMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#52525b'),
      metalness: 0.85,
      roughness: 0.28,
    })
    materials.push(accentBarMat)
    const accentBar = new THREE.Mesh(accentBarGeo, accentBarMat)
    accentBar.position.set(deckW / 2 - 0.56, 0.11, -deckD / 2 + 0.22)
    boardGroup.add(accentBar)

    // Shared geometries & switch stem materials across all 20 keycaps
    const keycapBodyGeo = createSculptedKeycapGeometry()
    const keycapPlateGeo = createKeycapTopPlateGeometry()
    const stemBaseGeo = new THREE.BoxGeometry(0.46, 0.22, 0.46)
    const stemCrossGeo = new THREE.BoxGeometry(0.24, 0.14, 0.24)
    geometries.push(keycapBodyGeo, keycapPlateGeo, stemBaseGeo, stemCrossGeo)

    const stemBaseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#1c1c21'),
      roughness: 0.55,
      metalness: 0.2,
    })
    const stemCrossMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d71921'),
      roughness: 0.45,
      metalness: 0.1,
    })
    materials.push(stemBaseMat, stemCrossMat)

    const hitTargets: THREE.Mesh[] = []
    const rigMap = new Map<string, KeycapRig>()

    const startX = -((cols - 1) * pitchX) / 2
    const startZ = -((rows - 1) * pitchZ) / 2 + 0.04

    skills.forEach((skill, idx) => {
      const col = idx % cols
      const row = Math.floor(idx / cols)
      const x = startX + col * pitchX
      const z = startZ + row * pitchZ

      // Stationary mechanical switch stem underneath each keycap
      const stemBase = new THREE.Mesh(stemBaseGeo, stemBaseMat)
      stemBase.position.set(x, 0.16, z)
      boardGroup.add(stemBase)

      const stemCross = new THREE.Mesh(stemCrossGeo, stemCrossMat)
      stemCross.position.set(x, 0.26, z)
      boardGroup.add(stemCross)

      // Movable keycap assembly
      const keyGroup = new THREE.Group()
      keyGroup.position.set(x, 0.24, z)
      keyGroup.userData.skillId = skill.id

      const skirtMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(skill.skirtColor),
        roughness: 0.36,
        metalness: 0.05,
        clearcoat: 0.24,
        clearcoatRoughness: 0.38,
      })
      materials.push(skirtMat)

      const bodyMesh = new THREE.Mesh(keycapBodyGeo, skirtMat)
      bodyMesh.castShadow = true
      bodyMesh.receiveShadow = true
      bodyMesh.userData.skillId = skill.id
      keyGroup.add(bodyMesh)
      hitTargets.push(bodyMesh)

      const faceTexture = createKeycapFaceTexture(skill)
      textures.push(faceTexture)

      const plateFaceMat = new THREE.MeshPhysicalMaterial({
        map: faceTexture,
        roughness: 0.3,
        metalness: 0.04,
        clearcoat: 0.32,
        clearcoatRoughness: 0.34,
      })
      materials.push(plateFaceMat)

      const plateFaceMesh = new THREE.Mesh(keycapPlateGeo, plateFaceMat)
      plateFaceMesh.receiveShadow = true
      plateFaceMesh.userData.skillId = skill.id
      keyGroup.add(plateFaceMesh)
      hitTargets.push(plateFaceMesh)

      boardGroup.add(keyGroup)

      rigMap.set(skill.id, {
        skillId: skill.id,
        group: keyGroup,
        targetY: 0,
        currentY: 0,
        velocityY: 0,
        baseScale: 1,
        clickImpulse: 0,
      })
    })

    rigsRef.current = rigMap

    // Pointer raycasting + subtle parallax tilt
    const raycaster = new THREE.Raycaster()
    const pointerNdc = new THREE.Vector2(-99, -99)
    let targetRotX = 0.05
    let targetRotY = 0.06
    let pointerDownPos: { x: number; y: number } | null = null

    const updatePointerFromEvent = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((clientY - rect.top) / rect.height) * 2 + 1
      pointerNdc.set(nx, ny)

      if (!prefersReducedMotion) {
        targetRotX = 0.05 - ny * 0.045
        targetRotY = 0.06 + nx * 0.06
      }

      raycaster.setFromCamera(pointerNdc, camera)
      const intersects = raycaster.intersectObjects(hitTargets, false)
      const hitSkillId = (intersects[0]?.object?.userData?.skillId as string | undefined) ?? null

      renderer.domElement.style.cursor = hitSkillId ? 'pointer' : 'default'
      if (hitSkillId !== hoveredIdRef.current) {
        onHoverChangeRef.current(hitSkillId)
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      updatePointerFromEvent(e.clientX, e.clientY)
    }

    const handlePointerLeave = () => {
      pointerNdc.set(-99, -99)
      targetRotX = 0.05
      targetRotY = 0.06
      renderer.domElement.style.cursor = 'default'
      if (hoveredIdRef.current !== null) {
        onHoverChangeRef.current(null)
      }
    }

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY }
    }

    const handlePointerUp = (e: PointerEvent) => {
      if (pointerDownPos) {
        const dx = e.clientX - pointerDownPos.x
        const dy = e.clientY - pointerDownPos.y
        pointerDownPos = null
        if (dx * dx + dy * dy > 144) return
      }

      const rect = renderer.domElement.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1
      pointerNdc.set(nx, ny)
      raycaster.setFromCamera(pointerNdc, camera)
      const intersects = raycaster.intersectObjects(hitTargets, false)
      const hitSkillId = intersects[0]?.object?.userData?.skillId as string | undefined
      if (hitSkillId) {
        const rig = rigMap.get(hitSkillId)
        if (rig) {
          rig.clickImpulse = -0.08
        }
        onSelectRef.current(hitSkillId)
      }
    }

    const domEl = renderer.domElement
    domEl.addEventListener('pointermove', handlePointerMove)
    domEl.addEventListener('pointerleave', handlePointerLeave)
    domEl.addEventListener('pointerdown', handlePointerDown)
    domEl.addEventListener('pointerup', handlePointerUp)

    const resizeObserver = new ResizeObserver(() => {
      updateSize()
      renderer.render(scene, camera)
      const rect = container.getBoundingClientRect()
      isVisible = rect.bottom > 0 && rect.top < window.innerHeight
      if (isVisible && rafId === 0) {
        rafId = requestAnimationFrame(animate)
      }
    })
    resizeObserver.observe(container)

    let isVisible = true
    let rafId = 0

    const animate = () => {
      if (!isVisible) {
        rafId = 0
        return
      }
      rafId = requestAnimationFrame(animate)

      // Smooth board tilt interpolation
      boardGroup.rotation.x += (targetRotX - boardGroup.rotation.x) * 0.08
      boardGroup.rotation.y += (targetRotY - boardGroup.rotation.y) * 0.08

      // Mechanical spring physics per keycap
      const curSelected = selectedIdRef.current
      const curHovered = hoveredIdRef.current

      rigMap.forEach((rig) => {
        const isSelected = rig.skillId === curSelected
        const isHovered = rig.skillId === curHovered

        let targetOffset = 0
        if (isSelected) targetOffset = -0.155
        else if (isHovered) targetOffset = -0.085

        if (Math.abs(rig.clickImpulse) > 0.001) {
          targetOffset += rig.clickImpulse
          rig.clickImpulse *= 0.72
        } else {
          rig.clickImpulse = 0
        }

        const stiffness = 0.24
        const damping = 0.64
        const force = (targetOffset - rig.currentY) * stiffness
        rig.velocityY = (rig.velocityY + force) * damping
        rig.currentY += rig.velocityY

        rig.group.position.y = 0.24 + rig.currentY

        // Subtle tactile pitch when pressed
        const pressRatio = THREE.MathUtils.clamp(-rig.currentY / 0.16, 0, 1)
        rig.group.rotation.x = pressRatio * 0.03
        const targetScale = isSelected ? 1.015 : isHovered ? 1.008 : 1
        rig.baseScale += (targetScale - rig.baseScale) * 0.16
        rig.group.scale.setScalar(rig.baseScale)
      })

      renderer.render(scene, camera)
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        isVisible = Boolean(entry?.isIntersecting)
        if (isVisible && rafId === 0) {
          rafId = requestAnimationFrame(animate)
        }
      },
      { threshold: 0.02 }
    )
    intersectionObserver.observe(container)

    rafId = requestAnimationFrame(animate)

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId)
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      domEl.removeEventListener('pointermove', handlePointerMove)
      domEl.removeEventListener('pointerleave', handlePointerLeave)
      domEl.removeEventListener('pointerdown', handlePointerDown)
      domEl.removeEventListener('pointerup', handlePointerUp)

      geometries.forEach((g) => g.dispose())
      materials.forEach((m) => m.dispose())
      textures.forEach((t) => t.dispose())
      envTarget.dispose()
      renderer.dispose()
      if (domEl.parentNode === container) {
        container.removeChild(domEl)
      }
      rigsRef.current.clear()
    }
  }, [skills])

  return (
    <div
      ref={containerRef}
      className="relative h-[320px] w-full sm:h-[400px] lg:h-[450px]"
      aria-label="Interactive 3D Mechanical Tech Stack Keyboard"
    />
  )
}
