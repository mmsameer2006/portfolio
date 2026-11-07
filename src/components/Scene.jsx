import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function rng(seed) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

// Animated 3D bar chart on a glowing grid.
function Bars({ size, reduced }) {
  const ref = useRef()
  const invalidate = useThree((s) => s.invalidate)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const bars = useMemo(() => {
    const r = rng(7)
    const out = []
    const gap = 0.42
    for (let i = 0; i < size; i++)
      for (let j = 0; j < size; j++)
        out.push({
          x: (i - (size - 1) / 2) * gap,
          z: (j - (size - 1) / 2) * gap,
          h: 0.35 + r() * 1.5,
          phase: r() * Math.PI * 2,
        })
    return out
  }, [size])

  useEffect(() => {
    if (!ref.current) return
    const a = new THREE.Color('#8B5CF6')
    const b = new THREE.Color('#00E5FF')
    const c = new THREE.Color()
    bars.forEach((bar, i) => {
      c.copy(a).lerp(b, (bar.h - 0.35) / 1.5)
      ref.current.setColorAt(i, c)
    })
    ref.current.instanceColor.needsUpdate = true
    invalidate()
  }, [bars, invalidate])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = reduced ? 0 : clock.elapsedTime
    bars.forEach((bar, i) => {
      const h = bar.h * (0.78 + 0.22 * Math.sin(t * 0.9 + bar.phase))
      dummy.position.set(bar.x, h / 2 - 0.9, bar.z)
      dummy.scale.set(1, h, 1)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[null, null, bars.length]}>
      <boxGeometry args={[0.28, 1, 0.28]} />
      <meshStandardMaterial metalness={0.35} roughness={0.35} />
    </instancedMesh>
  )
}

// Floating scatter plot above the bars.
function Scatter({ count }) {
  const ref = useRef()
  const arr = useMemo(() => {
    const r = rng(21)
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const x = (r() - 0.5) * 3
      a.set([x, 0.9 + x * 0.25 + (r() - 0.5) * 0.9, (r() - 0.5) * 1.6], i * 3)
    }
    return a
  }, [count])
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.05
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={arr} count={arr.length / 3} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#00E5FF" size={0.06} sizeAttenuation transparent opacity={0.9} />
    </points>
  )
}

function Particles({ count, reduced }) {
  const ref = useRef()
  const arr = useMemo(() => {
    const r = rng(5)
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) a.set([(r() - 0.5) * 9, (r() - 0.5) * 6, (r() - 0.5) * 7], i * 3)
    return a
  }, [count])
  useFrame((_, dt) => {
    if (!reduced && ref.current) ref.current.rotation.y += dt * 0.025
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={arr} count={arr.length / 3} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#a78bfa" size={0.03} sizeAttenuation transparent opacity={0.7} />
    </points>
  )
}

function Shapes({ reduced }) {
  const speed = reduced ? 0 : 1.4
  return (
    <>
      <Float speed={speed} floatIntensity={0.9} rotationIntensity={1.2}>
        <mesh position={[-2.1, 1.2, -0.5]}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#3B82F6" wireframe emissive="#3B82F6" emissiveIntensity={0.9} />
        </mesh>
      </Float>
      <Float speed={speed} floatIntensity={0.8} rotationIntensity={1.4}>
        <mesh position={[2.2, 1.5, 0.2]}>
          <octahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial color="#8B5CF6" wireframe emissive="#8B5CF6" emissiveIntensity={0.9} />
        </mesh>
      </Float>
      <Float speed={speed} floatIntensity={1} rotationIntensity={1}>
        <mesh position={[1.7, -0.6, 1.4]}>
          <torusGeometry args={[0.28, 0.07, 12, 32]} />
          <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={0.7} />
        </mesh>
      </Float>
    </>
  )
}

function Rig({ children, reduced }) {
  const g = useRef()
  useFrame(({ pointer, clock }, dt) => {
    if (!g.current || reduced) return
    g.current.rotation.y = clock.elapsedTime * 0.12 + pointer.x * 0.5
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -pointer.y * 0.25 + 0.1, 1 - Math.pow(0.001, dt))
  })
  return <group ref={g}>{children}</group>
}

export default function Scene({ active = true }) {
  const low = window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <Canvas
      camera={{ position: [0, 1.1, 5.2], fov: 45 }}
      dpr={low ? 1 : [1, 1.5]}
      frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 3, 3]} intensity={40} color="#00E5FF" />
      <pointLight position={[-3, 1, 2]} intensity={40} color="#8B5CF6" />
      <Rig reduced={reduced}>
        <Bars size={low ? 4 : 5} reduced={reduced} />
        <gridHelper args={[3.2, low ? 8 : 12, '#8B5CF6', '#2a2f55']} position={[0, -0.9, 0]} />
        <Scatter count={low ? 20 : 36} />
        <Shapes reduced={reduced} />
      </Rig>
      <Particles count={low ? 150 : 350} reduced={reduced} />
    </Canvas>
  )
}