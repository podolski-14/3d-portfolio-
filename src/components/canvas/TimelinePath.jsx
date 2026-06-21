import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Billboard } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'
import { timeline, colors } from '../../data/portfolio.js'

const TIMELINE_Y = -24

// X / Y / Z offsets for each milestone relative to the section center.
const milestoneOffsets = [
  [-5.0,  0.5, -0.6],   // 2023
  [-2.5, -0.7,  0.8],   // 2024 BTS
  [ 0.0,  0.5, -0.6],   // 2025 SRMSTAGE
  [ 2.5, -0.7,  0.8],   // 2025 Darkom
  [ 5.0,  0.5, -0.6],   // 2025 Open to work
]

function MilestoneNode({ data, position, accent, index }) {
  const [hovered, setHovered] = useState(false)
  const groupRef = useRef()
  const phase = useMemo(() => index * 0.7, [index])

  const { scale, glow, detailScale, ringPulse } = useSpring({
    scale: hovered ? 1.5 : 1,
    glow: hovered ? 2.2 : 0.9,
    detailScale: hovered ? 1 : 0,
    ringPulse: hovered ? 1.4 : 1,
    config: { mass: 1, tension: 200, friction: 22 },
  })

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.position.y = position[1] + Math.sin(t * 0.8 + phase) * 0.08
  })

  // Year labels alternate above / below the node
  const labelAbove = position[1] > TIMELINE_Y

  return (
    <group ref={groupRef} position={position}>
      {/* glowing core sphere */}
      <animated.mesh
        scale={scale}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          setHovered(false)
          document.body.style.cursor = ''
        }}
      >
        <sphereGeometry args={[0.28, 32, 32]} />
        <animated.meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={glow}
          metalness={0.2}
          roughness={0.3}
          toneMapped={false}
        />
      </animated.mesh>

      {/* pulsing halo ring */}
      <Billboard>
        <animated.mesh scale={ringPulse}>
          <ringGeometry args={[0.4, 0.46, 64]} />
          <meshBasicMaterial color={accent} transparent opacity={0.35} toneMapped={false} />
        </animated.mesh>
      </Billboard>

      {/* always-visible year + title label */}
      <Billboard position={[0, labelAbove ? 1.0 : -1.0, 0]}>
        <Text
          fontSize={0.2}
          anchorX="center"
          anchorY="middle"
          color={accent}
          material-toneMapped={false}
          letterSpacing={0.05}
        >
          {data.year}
        </Text>
        <Text
          fontSize={0.13}
          position={[0, -0.25, 0]}
          anchorX="center"
          anchorY="middle"
          color="#e7e9f4"
          maxWidth={2.4}
        >
          {data.title}
        </Text>
      </Billboard>

      {/* hover-revealed detail panel */}
      <Billboard position={[0, labelAbove ? -1.0 : 1.0, 0]}>
        <animated.group scale={detailScale}>
          <mesh>
            <planeGeometry args={[2.6, 0.55]} />
            <meshBasicMaterial color="#0A0A0F" transparent opacity={0.9} />
          </mesh>
          <mesh position={[-1.25, 0, 0.001]}>
            <planeGeometry args={[0.06, 0.55]} />
            <meshBasicMaterial color={accent} toneMapped={false} />
          </mesh>
          <Text
            fontSize={0.105}
            position={[0.05, 0, 0.002]}
            anchorX="center"
            anchorY="middle"
            color="#e7e9f4"
            maxWidth={2.3}
          >
            {data.detail}
          </Text>
        </animated.group>
      </Billboard>

      {/* connector tick from node to label */}
      <mesh position={[0, labelAbove ? 0.5 : -0.5, 0]}>
        <planeGeometry args={[0.02, 0.4]} />
        <meshBasicMaterial color={accent} transparent opacity={0.45} toneMapped={false} />
      </mesh>
    </group>
  )
}

function PathTube({ points, accent }) {
  // CatmullRom curve through the milestone points
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(...p)),
      false,
      'catmullrom',
      0.4,
    )
  }, [points])

  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 200, 0.04, 12, false), [curve])

  // animated emissive pulse
  const matRef = useRef()
  useFrame(({ clock }) => {
    if (!matRef.current) return
    matRef.current.emissiveIntensity = 1.2 + Math.sin(clock.getElapsedTime() * 1.4) * 0.4
  })

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        ref={matRef}
        color={accent}
        emissive={accent}
        emissiveIntensity={1.2}
        toneMapped={false}
        metalness={0.2}
        roughness={0.4}
      />
    </mesh>
  )
}

function PathFlow({ points, accent }) {
  // Small glowing particle that travels along the path on loop.
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        points.map((p) => new THREE.Vector3(...p)),
        false,
        'catmullrom',
        0.4,
      ),
    [points],
  )
  const meshRef = useRef()
  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = (clock.getElapsedTime() * 0.12) % 1
    const pos = curve.getPointAt(t)
    meshRef.current.position.copy(pos)
  })
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color={accent} toneMapped={false} />
    </mesh>
  )
}

export default function TimelinePath() {
  const accent = colors.primary

  const milestonePositions = useMemo(
    () => milestoneOffsets.map(([x, y, z]) => [x, TIMELINE_Y + y, z]),
    [],
  )

  return (
    <group>
      {/* lighting */}
      <pointLight position={[0, TIMELINE_Y + 3, 4]} intensity={0.7} color="#ffffff" />
      <pointLight position={[-5, TIMELINE_Y, 3]} intensity={0.4} color={colors.primary} />
      <pointLight position={[5, TIMELINE_Y, 3]} intensity={0.4} color={colors.coral} />

      {/* heading */}
      <Text
        fontSize={0.42}
        position={[0, TIMELINE_Y + 2.7, 0]}
        anchorX="center"
        anchorY="middle"
        color={colors.coral}
        material-toneMapped={false}
        letterSpacing={0.04}
      >
        Timeline
      </Text>
      <Text
        fontSize={0.12}
        position={[0, TIMELINE_Y + 2.22, 0]}
        anchorX="center"
        anchorY="middle"
        color="#9aa0b4"
        letterSpacing={0.28}
      >
        FROM CURIOUS TO FULL STACK — HOVER A NODE FOR DETAIL
      </Text>

      {/* the glowing path */}
      <PathTube points={milestonePositions} accent={accent} />
      <PathFlow points={milestonePositions} accent={accent} />

      {/* milestone nodes */}
      {timeline.map((data, i) => (
        <MilestoneNode
          key={i}
          data={data}
          position={milestonePositions[i]}
          accent={accent}
          index={i}
        />
      ))}
    </group>
  )
}
