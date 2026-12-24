import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, TorusKnot } from '@react-three/drei'
import { useRef } from 'react'

function Orb() {
  const ref = useRef()
  useFrame((state, delta) => { if (ref.current) { ref.current.rotation.x += delta * 0.16; ref.current.rotation.y += delta * 0.24 } })
  return <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.2}>
    <TorusKnot ref={ref} args={[0.82, 0.25, 180, 24]}>
      <MeshDistortMaterial color="#8B5CF6" emissive="#6D28D9" emissiveIntensity={0.45} roughness={0.18} metalness={0.72} distort={0.28} speed={2} />
    </TorusKnot>
    <Sphere args={[0.18, 32, 32]} position={[1.35, 0.75, -0.4]}><meshStandardMaterial color="#ec4899" emissive="#831843" emissiveIntensity={1.2} /></Sphere>
    <Sphere args={[0.11, 24, 24]} position={[-1.3, -0.85, 0.4]}><meshStandardMaterial color="#8b5cf6" emissive="#6d28d9" emissiveIntensity={1.4} /></Sphere>
  </Float>
}

export default function Scene3D() {
  return <div className="scene-wrap" aria-label="Abstract animated 3D purple object"><Canvas camera={{ position: [0, 0, 4.4], fov: 42 }} dpr={[1, 1.6]}>
    <ambientLight intensity={1.3} /><pointLight position={[3, 3, 4]} intensity={35} color="#c4b5fd" /><pointLight position={[-4, -2, 2]} intensity={20} color="#ec4899" />
    <Orb />
  </Canvas></div>
}
