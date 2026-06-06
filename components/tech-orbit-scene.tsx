"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, Text, Icosahedron, MeshDistortMaterial } from "@react-three/drei"
import { Suspense, useMemo, useRef } from "react"
import * as THREE from "three"
import { orbitingTech } from "@/data/skills"

function TechLabel({ label, position }: { label: string; position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ camera }) => {
    if (ref.current) ref.current.lookAt(camera.position)
  })
  return (
    <group ref={ref} position={position}>
      <Text
        fontSize={0.26}
        color="#f4f4f5"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.004}
        outlineColor="#18181b"
      >
        {label}
      </Text>
    </group>
  )
}

function Orbit() {
  const groupRef = useRef<THREE.Group>(null)

  const items = useMemo(() => {
    const count = orbitingTech.length
    return orbitingTech.map((label, i) => {
      const y = 1 - (i / (count - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const golden = Math.PI * (3 - Math.sqrt(5))
      const theta = golden * i
      const pos: [number, number, number] = [
        Math.cos(theta) * radius * 3,
        y * 2.4,
        Math.sin(theta) * radius * 3,
      ]
      return { label, pos }
    })
  }, [])

  useFrame((state) => {
    if (groupRef.current) groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.12
  })

  return (
    <group ref={groupRef}>
      <Icosahedron args={[1.1, 3]}>
        <MeshDistortMaterial color="#e8b53a" roughness={0.15} metalness={0.6} distort={0.3} speed={1.5} />
      </Icosahedron>
      {items.map((item, i) => (
        <Float key={i} speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
          <TechLabel label={item.label} position={item.pos} />
        </Float>
      ))}
    </group>
  )
}

export function TechOrbitScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.6} />
        <pointLight position={[-5, -3, 2]} intensity={1} color="#e8b53a" />
        <Orbit />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}
