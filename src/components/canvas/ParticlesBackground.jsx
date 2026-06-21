import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 500

export default function ParticlesBackground() {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const data = useMemo(() => {
    const arr = []
    for (let i = 0; i < COUNT; i++) {
      arr.push({
        x: (Math.random() - 0.5) * 40,
        y: (Math.random() - 0.5) * 60,
        z: (Math.random() - 0.5) * 30 - 5,
        speed: 0.02 + Math.random() * 0.05,
        offset: Math.random() * Math.PI * 2,
        scale: 0.4 + Math.random() * 0.8,
      })
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (!meshRef.current) return
    for (let i = 0; i < COUNT; i++) {
      const p = data[i]
      const y = p.y + Math.sin(t * p.speed + p.offset) * 0.6
      const x = p.x + Math.cos(t * p.speed * 0.6 + p.offset) * 0.3
      dummy.position.set(x, y, p.z)
      dummy.scale.setScalar(p.scale * 0.04)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, COUNT]} frustumCulled={false}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
    </instancedMesh>
  )
}
