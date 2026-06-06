"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, Float, Icosahedron, Line, MeshDistortMaterial, Sphere } from "@react-three/drei"
import { Suspense, useMemo, useRef } from "react"
import * as THREE from "three"

function ParticleField({ count = 1800 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const { mouse } = useThree()

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const goldColor = new THREE.Color("#e8b53a")
    const whiteColor = new THREE.Color("#c8c8d4")

    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 12
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      const t = Math.random()
      const c = goldColor.clone().lerp(whiteColor, t)
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return { positions, colors }
  }, [count])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.getElapsedTime()
    pointsRef.current.rotation.y = t * 0.025
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      mouse.y * 0.2,
      0.03,
    )
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -mouse.x * 0.15,
      0.03,
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function NeuralCore() {
  const groupRef = useRef<THREE.Group>(null)
  const { mouse } = useThree()

  const { nodes, edges } = useMemo(() => {
    const nodeCount = 32
    const nodes: THREE.Vector3[] = []
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2
      const radius = Math.sqrt(Math.max(0, 1 - y * y))
      const golden = Math.PI * (3 - Math.sqrt(5))
      const theta = golden * i
      nodes.push(
        new THREE.Vector3(Math.cos(theta) * radius, y, Math.sin(theta) * radius).multiplyScalar(1.9),
      )
    }
    const edges: [THREE.Vector3, THREE.Vector3][] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.6) edges.push([nodes[i], nodes[j]])
      }
    }
    return { nodes, edges }
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.15
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouse.y * 0.35, 0.04)
  })

  return (
    <group ref={groupRef}>
      {edges.map((edge, i) => (
        <Line key={i} points={edge} color="#3a3a4a" lineWidth={0.5} transparent opacity={0.3} />
      ))}
      {nodes.map((pos, i) => {
        const isPrimary = i % 5 === 0
        return (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[isPrimary ? 0.08 : 0.045, 12, 12]} />
            <meshStandardMaterial
              color={isPrimary ? "#e8b53a" : "#c8c8d4"}
              emissive={isPrimary ? "#e8b53a" : "#8888a0"}
              emissiveIntensity={isPrimary ? 0.9 : 0.3}
              roughness={0.2}
              metalness={0.5}
            />
          </mesh>
        )
      })}
    </group>
  )
}

function AnimatedRings() {
  const ring1 = useRef<THREE.Mesh>(null)
  const ring2 = useRef<THREE.Mesh>(null)
  const ring3 = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.12
      ring1.current.rotation.z = t * 0.08
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.1
      ring2.current.rotation.z = -t * 0.06
    }
    if (ring3.current) {
      ring3.current.rotation.x = -t * 0.09
      ring3.current.rotation.y = t * 0.14
    }
  })

  const torusMaterial = (
    <meshStandardMaterial
      color="#e8b53a"
      emissive="#e8b53a"
      emissiveIntensity={0.15}
      metalness={0.7}
      roughness={0.3}
      transparent
      opacity={0.18}
      wireframe
    />
  )

  return (
    <group>
      <mesh ref={ring1}>
        <torusGeometry args={[2.8, 0.012, 2, 120]} />
        {torusMaterial}
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, Math.PI / 4]}>
        <torusGeometry args={[3.5, 0.008, 2, 120]} />
        {torusMaterial}
      </mesh>
      <mesh ref={ring3} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[4.2, 0.006, 2, 120]} />
        {torusMaterial}
      </mesh>
    </group>
  )
}

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2
    }
  })
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={meshRef}>
        <Sphere args={[0.7, 64, 64]}>
          <MeshDistortMaterial
            color="#1a1a2e"
            emissive="#e8b53a"
            emissiveIntensity={0.08}
            roughness={0.1}
            metalness={0.9}
            distort={0.25}
            speed={2}
          />
        </Sphere>
      </mesh>
    </Float>
  )
}

function FloatingAccents() {
  return (
    <group>
      <Float speed={1.8} rotationIntensity={1.4} floatIntensity={2.2}>
        <Icosahedron args={[0.3, 0]} position={[3.8, 1.4, -1.2]}>
          <meshStandardMaterial color="#f4f4f5" roughness={0.1} metalness={0.9} />
        </Icosahedron>
      </Float>
      <Float speed={2.4} rotationIntensity={1.8} floatIntensity={1.8}>
        <Icosahedron args={[0.22, 0]} position={[-3.8, -1.0, 0.6]}>
          <meshStandardMaterial
            color="#e8b53a"
            roughness={0.1}
            metalness={0.6}
            emissive="#e8b53a"
            emissiveIntensity={0.35}
          />
        </Icosahedron>
      </Float>
      <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.4}>
        <Icosahedron args={[0.18, 0]} position={[2.2, -2.5, 1.0]}>
          <meshStandardMaterial color="#8888aa" roughness={0.2} metalness={0.8} />
        </Icosahedron>
      </Float>
      <Float speed={3.0} rotationIntensity={2.0} floatIntensity={2.5}>
        <Icosahedron args={[0.12, 0]} position={[-2.0, 2.8, -0.8]}>
          <meshStandardMaterial
            color="#e8b53a"
            roughness={0.05}
            metalness={0.5}
            emissive="#e8b53a"
            emissiveIntensity={0.5}
          />
        </Icosahedron>
      </Float>
    </group>
  )
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1.4} />
        <pointLight position={[-4, -2, 3]} intensity={1.6} color="#e8b53a" />
        <pointLight position={[4, 3, -3]} intensity={0.6} color="#6060cc" />
        <ParticleField />
        <CoreSphere />
        <NeuralCore />
        <AnimatedRings />
        <FloatingAccents />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}
