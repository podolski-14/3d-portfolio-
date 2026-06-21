import { useState } from 'react'
import { Text, RoundedBox, Float } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import { projects, colors } from '../../data/portfolio.js'

const AnimatedGroup = animated('group')

const CARDS_Y = -8

function Tag({ label, color, x }) {
  return (
    <group position={[x, -1.05, 0.001]}>
      <mesh>
        <planeGeometry args={[0.58, 0.22]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} toneMapped={false} />
      </mesh>
      <Text
        fontSize={0.085}
        anchorX="center"
        anchorY="middle"
        color="#ffffff"
        position={[0, 0, 0.002]}
        material-toneMapped={false}
      >
        {label}
      </Text>
    </group>
  )
}

function ProjectCard({ project, position, baseTilt = 0 }) {
  const [hovered, setHovered] = useState(false)

  const { rotY, rim, lift } = useSpring({
    rotY: hovered ? Math.PI + baseTilt : baseTilt,
    rim: hovered ? 0.9 : 0.3,
    lift: hovered ? 0.18 : 0,
    config: { mass: 1, tension: 80, friction: 18 },
  })

  const handleClick = (e) => {
    e.stopPropagation()
    window.open(project.link, '_blank', 'noopener,noreferrer')
  }

  const tagOffset = (i) => {
    const n = project.tags.length
    const total = (n - 1) * 0.65
    return -total / 2 + i * 0.65
  }

  return (
    <Float floatIntensity={0.45} rotationIntensity={0.12} speed={1.3}>
      <AnimatedGroup
        position-x={position[0]}
        position-y={lift.to((v) => position[1] + v)}
        position-z={position[2]}
        rotation-y={rotY}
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
        onClick={handleClick}
      >
        {/* card body */}
        <RoundedBox args={[2.5, 3.3, 0.12]} radius={0.12} smoothness={4}>
          <animated.meshStandardMaterial
            color="#12121A"
            metalness={0.35}
            roughness={0.55}
            emissive={project.accent}
            emissiveIntensity={rim}
          />
        </RoundedBox>

        {/* soft glow halo behind the card */}
        <mesh position={[0, 0, -0.061]}>
          <planeGeometry args={[2.9, 3.7]} />
          <meshBasicMaterial color={project.accent} transparent opacity={0.12} />
        </mesh>

        {/* FRONT face */}
        <group position={[0, 0, 0.065]}>
          <mesh position={[0, 1.35, 0.001]}>
            <planeGeometry args={[0.35, 0.04]} />
            <meshBasicMaterial color={project.accent} toneMapped={false} />
          </mesh>

          <Text
            fontSize={0.32}
            position={[0, 0.85, 0.001]}
            anchorX="center"
            anchorY="middle"
            color={project.accent}
            material-toneMapped={false}
            maxWidth={2.2}
            letterSpacing={-0.01}
          >
            {project.name}
          </Text>

          <Text
            fontSize={0.13}
            position={[0, 0.45, 0.001]}
            anchorX="center"
            anchorY="middle"
            color="#9aa0b4"
            maxWidth={2.2}
          >
            {project.tagline}
          </Text>

          {project.tags.map((t, i) => (
            <Tag key={t} label={t} color={project.accent} x={tagOffset(i)} />
          ))}

          <Text
            fontSize={0.085}
            position={[0, -1.4, 0.001]}
            anchorX="center"
            anchorY="middle"
            color="#5b6178"
            letterSpacing={0.2}
          >
            HOVER TO FLIP
          </Text>
        </group>

        {/* BACK face (pre-rotated so text reads correctly when flipped) */}
        <group position={[0, 0, -0.065]} rotation-y={Math.PI}>
          <Text
            fontSize={0.18}
            position={[0, 1.2, 0.001]}
            anchorX="center"
            anchorY="middle"
            color={project.accent}
            material-toneMapped={false}
            letterSpacing={0.06}
          >
            {project.name.toUpperCase()}
          </Text>

          <mesh position={[0, 0.95, 0.001]}>
            <planeGeometry args={[1.4, 0.02]} />
            <meshBasicMaterial color={project.accent} transparent opacity={0.6} />
          </mesh>

          <Text
            fontSize={0.12}
            position={[0, 0.15, 0.001]}
            anchorX="center"
            anchorY="middle"
            color="#e7e9f4"
            maxWidth={2.05}
            lineHeight={1.45}
          >
            {project.description}
          </Text>

          <group position={[0, -1.25, 0.001]}>
            <mesh>
              <planeGeometry args={[1.55, 0.34]} />
              <meshBasicMaterial color={project.accent} transparent opacity={0.9} toneMapped={false} />
            </mesh>
            <Text
              fontSize={0.105}
              position={[0, 0, 0.002]}
              anchorX="center"
              anchorY="middle"
              color="#ffffff"
              letterSpacing={0.08}
            >
              VIEW ON GITHUB →
            </Text>
          </group>
        </group>
      </AnimatedGroup>
    </Float>
  )
}

export default function ProjectCards() {
  return (
    <group position={[0, CARDS_Y, 0]}>
      {/* lighting */}
      <pointLight position={[0, 2, 4]} intensity={0.9} color="#ffffff" />
      <pointLight position={[-4, 0, 3]} intensity={0.5} color={colors.primary} />
      <pointLight position={[4, 0, 3]} intensity={0.5} color={colors.coral} />

      {/* heading */}
      <Text
        fontSize={0.42}
        position={[0, 2.7, 0]}
        anchorX="center"
        anchorY="middle"
        color={colors.primary}
        material-toneMapped={false}
        letterSpacing={0.04}
      >
        Selected Projects
      </Text>

      <Text
        fontSize={0.12}
        position={[0, 2.2, 0]}
        anchorX="center"
        anchorY="middle"
        color="#9aa0b4"
        letterSpacing={0.28}
      >
        HOVER A CARD TO FLIP — CLICK TO OPEN
      </Text>

      <ProjectCard project={projects[0]} position={[-3.5, 0, 0]} baseTilt={0.18} />
      <ProjectCard project={projects[1]} position={[0, 0, 0.4]} baseTilt={-0.05} />
      <ProjectCard project={projects[2]} position={[3.5, 0, 0]} baseTilt={-0.18} />
    </group>
  )
}
