"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function LiquidOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = canvas?.parentElement
    if (!canvas || !container) return

    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    })
    if (!context) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      })
    } catch {
      return
    }
    container.classList.add("liquid-orb-ready")

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40)
    camera.position.set(0, 0, 4.7)

    scene.add(new THREE.AmbientLight(0xffffff, 1.3))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8)
    keyLight.position.set(-2.8, 3.2, 4)
    scene.add(keyLight)
    const blueLight = new THREE.PointLight(0x4f83ff, 8, 12)
    blueLight.position.set(2.8, -1.8, 2.2)
    scene.add(blueLight)
    const cyanLight = new THREE.PointLight(0x7de4ff, 5, 10)
    cyanLight.position.set(-2.4, -0.2, -1.4)
    scene.add(cyanLight)

    const objectGroup = new THREE.Group()
    scene.add(objectGroup)

    const orbMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xb7d8ff,
      emissive: 0x142f72,
      emissiveIntensity: 0.24,
      metalness: 0.14,
      roughness: 0.1,
      transmission: 0.42,
      thickness: 1.35,
      ior: 1.24,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    })
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.12, 5), orbMaterial)
    objectGroup.add(orb)

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x75a8ff, transparent: true, opacity: 0.56 })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.009, 8, 160), ringMaterial)
    ring.rotation.set(1.08, 0.12, -0.22)
    objectGroup.add(ring)

    const fineRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.004, 6, 160),
      new THREE.MeshBasicMaterial({ color: 0x93e8ff, transparent: true, opacity: 0.42 }),
    )
    fineRing.rotation.set(0.42, 0.62, 0.3)
    objectGroup.add(fineRing)

    const nodes = new THREE.Group()
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xe0f4ff })
    const nodePositions = [
      new THREE.Vector3(-0.44, 0.33, 1.015),
      new THREE.Vector3(0.36, -0.28, 1.03),
      new THREE.Vector3(0.27, 0.48, 0.99),
    ]
    nodePositions.forEach((position) => {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.035, 18, 18), nodeMaterial)
      node.position.copy(position)
      nodes.add(node)
    })
    const connections = new THREE.BufferGeometry().setFromPoints(nodePositions)
    const connectionLine = new THREE.Line(
      connections,
      new THREE.LineBasicMaterial({ color: 0xd3edff, transparent: true, opacity: 0.56 }),
    )
    nodes.add(connectionLine)
    objectGroup.add(nodes)

    let frame = 0
    let targetX = 0
    let targetY = 0
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = container.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    })
    resizeObserver.observe(container)

    const onPointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect()
      const isInside = event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom
      if (!isInside) {
        targetX = 0
        targetY = 0
        return
      }
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.35
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.25
    }
    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true })
    }

    const renderFrame = (time: number) => {
      frame = window.requestAnimationFrame(renderFrame)
      if (!reducedMotion) {
        objectGroup.rotation.y += (targetX + Math.sin(time * 0.00022) * 0.12 - objectGroup.rotation.y) * 0.035
        objectGroup.rotation.x += (targetY + Math.cos(time * 0.00018) * 0.06 - objectGroup.rotation.x) * 0.035
        ring.rotation.z += 0.0009
        fineRing.rotation.y -= 0.0007
      }
      renderer.render(scene, camera)
    }

    if (reducedMotion) {
      const { width, height } = container.getBoundingClientRect()
      renderer.setSize(width, height, false)
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    } else {
      frame = window.requestAnimationFrame(renderFrame)
    }

    return () => {
      window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener("pointermove", onPointerMove)
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.Line)) return
        object.geometry.dispose()
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        materials.forEach((material) => material.dispose())
      })
      container.classList.remove("liquid-orb-ready")
      renderer.dispose()
    }
  }, [])

  return (
    <div className="liquid-orb-stage" aria-hidden="true">
      <div className="liquid-orb-fallback">
        <span className="liquid-orb-fallback__ring liquid-orb-fallback__ring--wide" />
        <span className="liquid-orb-fallback__ring liquid-orb-fallback__ring--fine" />
        <span className="liquid-orb-fallback__sphere" />
      </div>
      <canvas ref={canvasRef} className="liquid-orb-canvas" />
    </div>
  )
}
