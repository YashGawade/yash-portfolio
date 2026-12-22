import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

function FloatingPlanet() {
  const group = useRef<Group>(null)

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y += 0.002
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.12
  })

  return (
    <group ref={group} position={[0.2, 0, 0]}>
      <mesh>
        <sphereGeometry args={[1.15, 48, 48]} />
        <meshStandardMaterial color="#3a4ba7" roughness={0.55} metalness={0.18} />
      </mesh>
      <mesh rotation={[1.15, 0.15, 0]}>
        <torusGeometry args={[1.65, 0.018, 12, 100]} />
        <meshBasicMaterial color="#6d74d8" transparent opacity={0.72} />
      </mesh>
    </group>
  )
}

export default function SpaceScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 38 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 4, 5]} intensity={3} color="#aebaff" />
      <pointLight position={[-3, -2, 3]} intensity={1.5} color="#7a4dff" />
      <FloatingPlanet />
    </Canvas>
  )
}
