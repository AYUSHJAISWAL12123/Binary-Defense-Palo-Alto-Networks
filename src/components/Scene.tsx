import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

// ── Procedural Tech Blocks (InstancedMesh for performance) ──────────────────
function TechBlocks() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const COUNT = 600
  
  const { dummy, initialPositions, speeds, phases } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const initialPositions: THREE.Vector3[] = []
    const speeds: number[] = []
    const phases: number[] = []

    for (let i = 0; i < COUNT; i++) {
      // Wide, flat landscape scatter
      const x = (Math.random() - 0.5) * 120
      const z = (Math.random() - 0.5) * 120
      const y = (Math.random() - 0.5) * 4 - 4
      initialPositions.push(new THREE.Vector3(x, y, z))
      speeds.push(0.15 + Math.random() * 0.4)
      phases.push(Math.random() * Math.PI * 2)
    }
    return { dummy, initialPositions, speeds, phases }
  }, [])

  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1c2230'),
    metalness: 0.9,
    roughness: 0.2,
    transparent: true,
    opacity: 0.85,
  }), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    for (let i = 0; i < COUNT; i++) {
      const pos = initialPositions[i]
      const bobY = Math.sin(t * speeds[i] + phases[i]) * 0.3
      dummy.position.set(pos.x, pos.y + bobY, pos.z)
      dummy.rotation.set(
        Math.sin(t * 0.1 + phases[i]) * 0.1,
        t * speeds[i] * 0.3 + phases[i],
        Math.cos(t * 0.08 + phases[i]) * 0.05
      )
      const scale = 0.3 + Math.abs(Math.sin(phases[i])) * 0.8
      const height = 0.5 + Math.random() * 0.1
      dummy.scale.set(scale, scale * height * 1.5, scale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, material, COUNT]} castShadow>
      <boxGeometry args={[1, 1, 1]} />
    </instancedMesh>
  )
}

// ── Emissive Flare Blocks (bright orange, acts as data pulse sources) ──────
function FlareBlocks() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const COUNT = 60

  const { dummy, initialPositions, speeds, phases } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const initialPositions: THREE.Vector3[] = []
    const speeds: number[] = []
    const phases: number[] = []

    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * 80
      const z = (Math.random() - 0.5) * 80
      const y = (Math.random() - 0.5) * 2
      initialPositions.push(new THREE.Vector3(x, y, z))
      speeds.push(0.3 + Math.random() * 0.8)
      phases.push(Math.random() * Math.PI * 2)
    }
    return { dummy, initialPositions, speeds, phases }
  }, [])

  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ff6b2b'),
    emissive: new THREE.Color('#ff6b2b'),
    emissiveIntensity: 2.5,
    metalness: 0.3,
    roughness: 0.1,
    transparent: true,
    opacity: 0.9,
  }), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    for (let i = 0; i < COUNT; i++) {
      const pos = initialPositions[i]
      const bobY = Math.sin(t * speeds[i] + phases[i]) * 0.5
      const pulse = 0.6 + Math.sin(t * speeds[i] * 2 + phases[i]) * 0.4
      dummy.position.set(pos.x, pos.y + bobY, pos.z)
      dummy.rotation.y = t * speeds[i] * 0.5 + phases[i]
      const s = 0.08 + pulse * 0.12
      dummy.scale.set(s, s * 2, s)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, material, COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
    </instancedMesh>
  )
}

// ── Teal Node Blocks (network pulses) ──────────────────────────────────────
function TealNodes() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const COUNT = 40

  const { dummy, initialPositions, speeds, phases } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const initialPositions: THREE.Vector3[] = []
    const speeds: number[] = []
    const phases: number[] = []

    for (let i = 0; i < COUNT; i++) {
      const angle = (i / COUNT) * Math.PI * 2
      const radius = 20 + Math.random() * 25
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = (Math.random() - 0.5) * 3
      initialPositions.push(new THREE.Vector3(x, y, z))
      speeds.push(0.2 + Math.random() * 0.5)
      phases.push(Math.random() * Math.PI * 2)
    }
    return { dummy, initialPositions, speeds, phases }
  }, [])

  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#00d4cc'),
    emissive: new THREE.Color('#00d4cc'),
    emissiveIntensity: 1.8,
    transparent: true,
    opacity: 0.8,
  }), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    for (let i = 0; i < COUNT; i++) {
      const pos = initialPositions[i]
      const bob = Math.sin(t * speeds[i] + phases[i]) * 0.4
      dummy.position.set(pos.x, pos.y + bob, pos.z)
      dummy.rotation.y = t * 0.2 + phases[i]
      const pulse = 0.7 + Math.sin(t * speeds[i] * 1.5 + phases[i]) * 0.3
      const s = 0.06 * pulse
      dummy.scale.set(s, s * 3, s)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, material, COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
    </instancedMesh>
  )
}

// ── Data Pulse Lines ─────────────────────────────────────────────────────────
function DataPulseRing({ radius, speed, phase, color }: {
  radius: number; speed: number; phase: number; color: string
}) {
  const ref = useRef<THREE.Mesh>(null!)
  const mat = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.15,
    wireframe: true,
  }), [color])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const s = 1 + Math.sin(t * speed + phase) * 0.05
    ref.current.scale.setScalar(s)
    ref.current.rotation.y = t * speed * 0.3
    ref.current.rotation.x = Math.sin(t * speed * 0.2 + phase) * 0.1
    if (mat instanceof THREE.MeshBasicMaterial) {
      mat.opacity = 0.05 + Math.abs(Math.sin(t * speed + phase)) * 0.12
    }
  })

  return (
    <mesh ref={ref} material={mat}>
      <torusGeometry args={[radius, 0.03, 4, 80]} />
    </mesh>
  )
}

// ── Grid Floor ───────────────────────────────────────────────────────────────
function GridFloor() {
  const ref = useRef<THREE.Mesh>(null!)
  const mat = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color('#1c2230'),
    transparent: true,
    opacity: 0.25,
    wireframe: true,
  }), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (ref.current) {
      ref.current.rotation.z = t * 0.008
    }
  })

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -6, 0]} material={mat}>
      <planeGeometry args={[200, 200, 40, 40]} />
    </mesh>
  )
}

// ── Camera rig ────────────────────────────────────────────────────────────────
function CameraRig() {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime()
    camera.position.x = Math.sin(t * 0.05) * 3
    camera.position.y = 6 + Math.sin(t * 0.04) * 1.5
    camera.position.z = 30 + Math.cos(t * 0.04) * 3
    camera.lookAt(0, -2, 0)
  })
  return null
}

// ── Main exported Scene ───────────────────────────────────────────────────────
export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 8, 30], fov: 60 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      style={{ background: '#050608' }}
      dpr={[1, 1.5]}
    >
      {/* Lights */}
      <ambientLight intensity={0.3} color="#1c2230" />
      <directionalLight position={[10, 20, 10]} intensity={0.8} color="#c4ccd8" />
      <pointLight position={[0, 5, 0]} intensity={3} color="#ff6b2b" distance={40} />
      <pointLight position={[-20, 8, -20]} intensity={2} color="#00d4cc" distance={50} />
      <pointLight position={[20, 2, 20]} intensity={1.5} color="#ff8c4a" distance={35} />

      {/* 3D Objects */}
      <TechBlocks />
      <FlareBlocks />
      <TealNodes />
      <GridFloor />

      {/* Pulse rings at different radii */}
      <DataPulseRing radius={15} speed={0.3} phase={0} color="#ff6b2b" />
      <DataPulseRing radius={22} speed={0.2} phase={1.5} color="#00d4cc" />
      <DataPulseRing radius={30} speed={0.15} phase={3} color="#ff6b2b" />
      <DataPulseRing radius={8} speed={0.5} phase={0.8} color="#00d4cc" />

      {/* Slow camera drift */}
      <CameraRig />

      {/* Post-processing */}
      <EffectComposer>
        <Bloom
          intensity={1.8}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.4}
          blendFunction={BlendFunction.ADD}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0005, 0.0005]}
          radialModulation={false}
          modulationOffset={0.15}
        />
      </EffectComposer>
    </Canvas>
  )
}
