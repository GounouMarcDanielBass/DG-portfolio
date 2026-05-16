import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export function ParticleWave({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<{
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    renderer: THREE.WebGLRenderer
    particles: THREE.Points
    particleMaterial: THREE.ShaderMaterial
    animationId: number | null
  } | null>(null)

  const getCurrentTheme = () => {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  }

  const getBackgroundColor = (theme: string) => {
    return theme === 'dark'
      ? new THREE.Color(0x0e0e0e)
      : new THREE.Color(0xffffff)
  }

  const getParticleColor = (theme: string) => {
    return theme === 'dark'
      ? new THREE.Vector3(1.0, 1.0, 1.0)
      : new THREE.Vector3(0.1, 0.1, 0.1)
  }

  const particleVertex = `
    attribute float scale;
    uniform float uTime;
    void main() {
      vec3 p = position;
      float s = scale;
      p.y += (sin(p.x + uTime) * 0.5) + (cos(p.y + uTime) * 0.1) * 2.0;
      p.x += (sin(p.y + uTime) * 0.5);
      s += (sin(p.x + uTime) * 0.5) + (cos(p.y + uTime) * 0.1) * 2.0;
      vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
      gl_PointSize = s * 15.0 * (1.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `

  const particleFragment = `
    uniform vec3 uColor;
    void main() {
      gl_FragColor = vec4(uColor, 0.15);
    }
  `

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const winWidth = window.innerWidth
    const winHeight = window.innerHeight
    const aspectRatio = winWidth / winHeight

    const camera = new THREE.PerspectiveCamera(75, aspectRatio, 0.01, 1000)
    camera.position.set(0, 6, 5)

    const scene = new THREE.Scene()

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(winWidth, winHeight)
    renderer.setClearColor(getBackgroundColor(getCurrentTheme()))

    const gap = 0.3
    const amountX = 200
    const amountY = 200
    const particleNum = amountX * amountY
    const particlePositions = new Float32Array(particleNum * 3)
    const particleScales = new Float32Array(particleNum)

    let i = 0, j = 0
    for (let ix = 0; ix < amountX; ix++) {
      for (let iy = 0; iy < amountY; iy++) {
        particlePositions[i] = ix * gap - ((amountX * gap) / 2)
        particlePositions[i + 1] = 0
        particlePositions[i + 2] = iy * gap - ((amountX * gap) / 2)
        particleScales[j] = 1
        i += 3; j++
      }
    }

    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    particleGeometry.setAttribute('scale', new THREE.BufferAttribute(particleScales, 1))

    const particleMaterial = new THREE.ShaderMaterial({
      transparent: true,
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      uniforms: {
        uTime: { type: 'f', value: 0 },
        uColor: { type: 'v3', value: getParticleColor(getCurrentTheme()) }
      }
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    sceneRef.current = { scene, camera, renderer, particles, particleMaterial, animationId: null }

    const animate = () => {
      if (!sceneRef.current) return
      const { scene, camera, renderer, particleMaterial } = sceneRef.current
      particleMaterial.uniforms.uTime.value += 0.05
      const currentTheme = getCurrentTheme()
      particleMaterial.uniforms.uColor.value = getParticleColor(currentTheme)
      renderer.setClearColor(getBackgroundColor(currentTheme))
      camera.lookAt(scene.position)
      renderer.render(scene, camera)
      sceneRef.current.animationId = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      if (!sceneRef.current) return
      const { camera, renderer } = sceneRef.current
      const winWidth = window.innerWidth
      const winHeight = window.innerHeight
      camera.aspect = winWidth / winHeight
      camera.updateProjectionMatrix()
      renderer.setSize(winWidth, winHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (sceneRef.current?.animationId) cancelAnimationFrame(sceneRef.current.animationId)
      window.removeEventListener('resize', handleResize)
      if (sceneRef.current) {
        const { scene, renderer, particles } = sceneRef.current
        scene.remove(particles)
        particles.geometry.dispose()
        particles.material.dispose()
        renderer.dispose()
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
    />
  )
}