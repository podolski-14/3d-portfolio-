import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Preload } from '@react-three/drei'

import ParticlesBackground from './components/canvas/ParticlesBackground.jsx'
import HeroText from './components/canvas/HeroText.jsx'
import ProjectCards from './components/canvas/ProjectCards.jsx'
import SkillSpheres from './components/canvas/SkillSpheres.jsx'
import TimelinePath from './components/canvas/TimelinePath.jsx'
import ContactForm from './components/canvas/ContactForm.jsx'

import Navbar from './components/ui/Navbar.jsx'
import LoadingScreen from './components/ui/LoadingScreen.jsx'
import MobileLayout from './components/ui/MobileLayout.jsx'

import { useScrollProgress, useCameraScroll } from './hooks/useScrollCamera.js'
import { sections } from './data/portfolio.js'
import { navStore } from './state/navStore.js'

function CameraRig({ progressRef }) {
  useCameraScroll(progressRef)
  return null
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return isMobile
}

export default function App() {
  const isMobile = useIsMobile()
  const [loading, setLoading] = useState(true)
  const progress = useScrollProgress()
  const progressRef = useRef(0)
  progressRef.current = progress

  // Belt-and-suspenders: force R3F to re-measure its parent on mount and
  // once more after first paint. Cheap insurance against 0-size first frames.
  useEffect(() => {
    const fire = () => window.dispatchEvent(new Event('resize'))
    const t1 = setTimeout(fire, 50)
    const t2 = setTimeout(fire, 300)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  const handleLoaderDone = () => {
    setLoading(false)
    // After the loader unmounts, the canvas is fully visible — re-measure.
    window.dispatchEvent(new Event('resize'))
  }

  const handleNavigate = (id) => navStore.navigateTo(id)

  if (isMobile) {
    return (
      <>
        <LoadingScreen onDone={() => setLoading(false)} />
        <MobileLayout />
      </>
    )
  }

  return (
    <>
      <LoadingScreen onDone={handleLoaderDone} />

      {/* Scroll spacer: gives the document N * 100vh of scroll height
          so the scrollbar can drive the camera through the scene. */}
      <div
        aria-hidden
        style={{ height: `${sections.length * 100}vh` }}
        className="w-full pointer-events-none"
      />

      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          resize={{ scroll: false, debounce: { scroll: 0, resize: 0 } }}
          style={{ width: '100%', height: '100%', display: 'block' }}
          onCreated={({ gl }) => {
            // Recover gracefully from WebGL context loss instead of staying black.
            const canvas = gl.domElement
            const onLost = (e) => {
              e.preventDefault()
              // eslint-disable-next-line no-console
              console.warn('[r3f] WebGL context lost — will attempt recovery')
            }
            const onRestored = () => {
              // eslint-disable-next-line no-console
              console.info('[r3f] WebGL context restored')
              window.dispatchEvent(new Event('resize'))
            }
            canvas.addEventListener('webglcontextlost', onLost, false)
            canvas.addEventListener('webglcontextrestored', onRestored, false)
          }}
        >
          <color attach="background" args={['#0A0A0F']} />
          <fog attach="fog" args={['#0A0A0F', 12, 45]} />

          {/* Global lights — always present, never inside a Suspense
              boundary, so meshes are never pure black on first paint. */}
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} intensity={1} />

          <CameraRig progressRef={progressRef} />

          {/* Per-section Suspense boundaries: if one section's resources
              suspend (e.g. font fetch), only that section is hidden — the
              rest of the scene still renders. */}
          <Suspense fallback={null}>
            <ParticlesBackground />
          </Suspense>

          <Suspense fallback={null}>
            <HeroText
              onView={() => handleNavigate('projects')}
              onHire={() => handleNavigate('contact')}
            />
          </Suspense>

          <Suspense fallback={null}>
            <ProjectCards />
          </Suspense>

          <Suspense fallback={null}>
            <SkillSpheres />
          </Suspense>

          <Suspense fallback={null}>
            <TimelinePath />
          </Suspense>

          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>

          <Suspense fallback={null}>
            <Preload all />
          </Suspense>

          {/* OrbitControls disabled — scroll rig drives the camera. */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={true}
            rotateSpeed={0.25}
            makeDefault={false}
            enabled={false}
          />
        </Canvas>
      </div>

      <Navbar />

      {/* Scroll indicator (fades after first scroll) */}
      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none text-white/40 text-xs tracking-[0.3em] uppercase"
        style={{ opacity: progress < 0.02 && !loading ? 1 : 0, transition: 'opacity 0.4s' }}
      >
        scroll
      </div>
    </>
  )
}
