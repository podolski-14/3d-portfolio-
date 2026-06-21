import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Billboard } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import { skills, colors, skillGroupColor } from '../../data/portfolio.js'

const SKILLS_Y = -16

// Compute a tidy grid for any number of skills. Picks cols based on count
// so 6 → 3×2, 9 → 3×3, 12 → 4×3, etc. Z alternates in a checkerboard so
// neighbors don't visually fuse into one mass.
function computeLayout(count) {
  let cols
  if (count <= 4) cols = count
  else if (count <= 6) cols = 3
  else if (count <= 9) cols = 3
  else cols = 4
  const rows = Math.ceil(count / cols)

  const xSpacing = 2.6
  const ySpacing = 1.55
  const layout = []

  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols)
    const c = i % cols
    // Center each row even if the last row is short.
    const itemsInRow = r === rows - 1 && count % cols !== 0 ? count % cols : cols
    const x = (c - (itemsInRow - 1) / 2) * xSpacing
    const y = ((rows - 1) / 2 - r) * ySpacing
    const z = (r + c) % 2 === 0 ? 0.5 : -0.4
    layout.push([x, y, z])
  }

  return layout
}

function SkillSphere({ skill, position }) {
  const [hovered, setHovered] = useState(false)
  const accent = skillGroupColor[skill.group] ?? colors.primary

  const { scale, glow, labelScale, ringOpacity } = useSpring({
    scale: hovered ? 1.4 : 1,
    glow: hovered ? 1.8 : 0.65,
    labelScale: hovered ? 1 : 0,
    ringOpacity: hovered ? 0.85 : 0.3,
    config: { mass: 1, tension: 200, friction: 22 },
  })

  const phase = useMemo(() => Math.random() * Math.PI * 2, [])
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.position.y = position[1] + Math.sin(t * 0.6 + phase) * 0.18
    groupRef.current.rotation.y = t * 0.25
  })

  return (
    <group ref={groupRef} position={position}>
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
        <sphereGeometry args={[0.5, 32, 32]} />
        <animated.meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={glow}
          metalness={0.35}
          roughness={0.3}
          toneMapped={false}
        />
      </animated.mesh>

      <Billboard>
        <mesh>
          <ringGeometry args={[0.72, 0.76, 64]} />
          <animated.meshBasicMaterial
            color={accent}
            transparent
            opacity={ringOpacity}
            toneMapped={false}
          />
        </mesh>
      </Billboard>

      <Billboard>
        <animated.group position-y={-1.05} scale={labelScale}>
          <mesh>
            <planeGeometry args={[1.6, 0.7]} />
            <meshBasicMaterial color="#0A0A0F" transparent opacity={0.88} />
          </mesh>
          <mesh position={[-0.74, 0, 0.001]}>
            <planeGeometry args={[0.06, 0.7]} />
            <meshBasicMaterial color={accent} toneMapped={false} />
          </mesh>
          <Text
            fontSize={0.18}
            position={[0.05, 0.13, 0.002]}
            anchorX="center"
            anchorY="middle"
            color="#ffffff"
            material-toneMapped={false}
          >
            {skill.name}
          </Text>
          <Text
            fontSize={0.16}
            position={[0.05, -0.17, 0.002]}
            anchorX="center"
            anchorY="middle"
            color={accent}
            material-toneMapped={false}
            letterSpacing={0.08}
          >
            {skill.level}%
          </Text>
        </animated.group>
      </Billboard>
    </group>
  )
}

export default function SkillSpheres() {
  const layout = useMemo(() => computeLayout(skills.length), [])

  return (
    <group position={[0, SKILLS_Y, 0]}>
      {/* lighting */}
      <pointLight position={[0, 3, 4]} intensity={0.75} color="#ffffff" />
      <pointLight position={[-4, 0, 2]} intensity={0.5} color={colors.primary} />
      <pointLight position={[4, 0, 2]} intensity={0.5} color={colors.teal} />

      {/* heading */}
      <Text
        fontSize={0.42}
        position={[0, 3.15, 0]}
        anchorX="center"
        anchorY="middle"
        color={colors.teal}
        material-toneMapped={false}
        letterSpacing={0.04}
      >
        Skills & Stack
      </Text>

      <Text
        fontSize={0.12}
        position={[0, 2.7, 0]}
        anchorX="center"
        anchorY="middle"
        color="#9aa0b4"
        letterSpacing={0.28}
      >
        HOVER A SPHERE TO REVEAL
      </Text>

      {/* legend */}
      <group position={[0, 2.3, 0]}>
        {[
          { label: 'FRONTEND',     color: colors.primary, x: -2.2 },
          { label: 'BACKEND·LANG', color: colors.teal,    x:  0.0 },
          { label: 'DATA·TOOLS',   color: colors.coral,   x:  2.2 },
        ].map((item) => (
          <group key={item.label} position={[item.x, 0, 0]}>
            <mesh position={[-0.55, 0, 0]}>
              <circleGeometry args={[0.06, 16]} />
              <meshBasicMaterial color={item.color} toneMapped={false} />
            </mesh>
            <Text
              fontSize={0.085}
              position={[0.05, 0, 0]}
              anchorX="center"
              anchorY="middle"
              color="#9aa0b4"
              letterSpacing={0.22}
            >
              {item.label}
            </Text>
          </group>
        ))}
      </group>

      {skills.map((skill, i) => (
        <SkillSphere key={skill.name} skill={skill} position={layout[i]} />
      ))}
    </group>
  )
}
