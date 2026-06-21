import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'
import { identity, colors } from '../../data/portfolio.js'

const AnimatedGroup = animated('group')

function OrbitingRing({ radius = 4.2, color = colors.primary }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    ref.current.rotation.x = Math.sin(t * 0.3) * 0.4
    ref.current.rotation.y = t * 0.4
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.04, 16, 128]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        toneMapped={false}
      />
    </mesh>
  )
}

function ParticleBurst() {
  const count = 80
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        dir: new THREE.Vector3(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
        ).normalize(),
        speed: 1 + Math.random() * 2,
      })),
    [],
  )
  const startRef = useRef(null)
  useFrame(({ clock }) => {
    if (!meshRef.current) return
    if (startRef.current === null) startRef.current = clock.getElapsedTime()
    const elapsed = clock.getElapsedTime() - startRef.current
    const life = Math.min(elapsed / 1.6, 1)
    const ease = 1 - Math.pow(1 - life, 3)
    for (let i = 0; i < count; i++) {
      const d = data[i]
      const r = ease * d.speed * 4
      dummy.position.set(d.dir.x * r, d.dir.y * r, d.dir.z * r)
      const s = (1 - life) * 0.08
      dummy.scale.setScalar(Math.max(0.001, s))
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
    meshRef.current.visible = life < 1
  })
  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color={colors.primary} toneMapped={false} />
    </instancedMesh>
  )
}

function RotatingName() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.4) * 0.25
  })
  return (
    <group ref={ref}>
      <Text
        fontSize={1.05}
        anchorX="center"
        anchorY="middle"
        letterSpacing={-0.02}
        position={[0, 0.4, 0]}
        material-toneMapped={false}
      >
        {identity.name}
        <meshStandardMaterial
          color={colors.primary}
          emissive={colors.primary}
          emissiveIntensity={0.6}
          toneMapped={false}
        />
      </Text>
    </group>
  )
}

function HeroButtons({ onView, onHire }) {
  return (
    <Html position={[0, -2.4, 0]} center transform={false} distanceFactor={undefined}>
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center pointer-events-auto">
        <button
          onClick={onView}
          className="px-6 py-3 rounded-full font-semibold text-white text-sm tracking-wide
                     bg-primary hover:bg-[#9b94e8] transition-all duration-300
                     shadow-[0_0_30px_rgba(127,119,221,0.5)] hover:shadow-[0_0_45px_rgba(127,119,221,0.8)]
                     hover:scale-105 active:scale-95"
        >
          View Projects
        </button>
        <button
          onClick={onHire}
          className="px-6 py-3 rounded-full font-semibold text-white text-sm tracking-wide
                     border border-teal/70 bg-teal/10 hover:bg-teal/20
                     transition-all duration-300 hover:scale-105 active:scale-95
                     shadow-[0_0_25px_rgba(29,158,117,0.35)]"
        >
          Hire Me
        </button>
      </div>
    </Html>
  )
}

export default function HeroText({ onView, onHire }) {
  // initial intro spring — slight scale + opacity
  const spring = useSpring({
    from: { scale: 0.6 },
    to: { scale: 1 },
    config: { mass: 1.2, tension: 140, friction: 18 },
    delay: 100,
  })

  return (
    <group position={[0, 0, 0]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color={colors.primary} />
      <pointLight position={[-5, -3, 3]} intensity={0.6} color={colors.teal} />

      <ParticleBurst />

      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <AnimatedGroup scale={spring.scale}>
          <RotatingName />
          <Text
            fontSize={0.42}
            position={[0, -0.9, 0]}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.08}
            material-toneMapped={false}
          >
            {identity.title.toUpperCase()}
            <meshStandardMaterial
              color={colors.teal}
              emissive={colors.teal}
              emissiveIntensity={0.5}
              toneMapped={false}
            />
          </Text>

          <Text
            fontSize={0.22}
            position={[0, -1.5, 0]}
            anchorX="center"
            anchorY="middle"
            color="#9aa0b4"
            material-toneMapped={false}
          >
            {identity.stack.join(' · ')}
          </Text>

          <OrbitingRing radius={4.2} color={colors.primary} />
          <group rotation={[Math.PI / 2.4, 0, 0]}>
            <OrbitingRing radius={4.8} color={colors.pink} />
          </group>
        </AnimatedGroup>
      </Float>

      <HeroButtons onView={onView} onHire={onHire} />
    </group>
  )
}
